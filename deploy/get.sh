#!/usr/bin/env bash
# UNI: поставить или обновить прямо с GitHub, одной командой. Архив скачивается сам, файлы переносить не нужно.
#
#   curl -fsSL https://raw.githubusercontent.com/vkardin/uni-homebot/main/deploy/get.sh | sudo bash
#
# После первого раза то же самое делает команда: sudo uni-update
#   sudo uni-update 10.5.0    # поставить именно эту версию
#   sudo uni-update --force   # переустановить ту же версию
#
# Берётся последний релиз. Перед перезапуском прогоняются тесты, .env и данные не меняются.
set -euo pipefail

main() {  # всё в функции: если связь оборвётся на середине скрипта, не выполнится ничего
    local repo="${UNI_REPO:-vkardin/uni-homebot}" dest="${UNI_DEST:-/opt/homebot}" unit="${UNI_UNIT:-/etc/systemd/system/homebot.service}"
    local want="" force=0 arg current="" latest file copy
    for arg in "$@"; do
        case "$arg" in
            --force) force=1 ;;
            -h | --help) echo "sudo uni-update [версия] [--force]"; return 0 ;;
            *) want="${arg#v}" ;;
        esac
    done
    [[ $EUID -eq 0 ]] || { echo "Нужны права администратора: sudo uni-update" >&2; return 1; }
    for arg in curl tar; do command -v "$arg" &>/dev/null || { echo "Не найден $arg, поставьте его и повторите" >&2; return 1; }; done
    [[ -f "$dest/homebot/__init__.py" ]] && current=$(sed -n 's/^__version__ = "\(.*\)"/\1/p' "$dest/homebot/__init__.py")

    if [[ -z "$want" ]]; then  # releases/latest перенаправляет на страницу последней версии
        latest=$(curl -fsSL --retry 3 -o /dev/null -w '%{url_effective}' "https://github.com/$repo/releases/latest") \
            || { echo "GitHub не отвечает, попробуйте позже" >&2; return 1; }
        want="${latest##*/v}"
    fi
    [[ "$want" =~ ^[0-9]+(\.[0-9A-Za-z-]+)+$ ]] || { echo "Не понял номер версии: $want" >&2; return 1; }
    if [[ "$want" == "$current" && $force -eq 0 ]]; then
        echo "UNI $current уже стоит, это последняя версия. Переустановить: sudo uni-update --force"
        return 0
    fi

    WORK=$(mktemp -d)
    trap 'rm -rf "$WORK"' EXIT
    file="homebot-$want.tar.gz"
    echo "UNI: ${current:-не установлен} → $want, скачиваю с GitHub"
    curl -fsSL --retry 3 -o "$WORK/$file" "https://github.com/$repo/releases/download/v$want/$file" \
        || { echo "Не скачалось: версии $want нет или GitHub не отвечает. Ничего не изменено" >&2; return 1; }
    tar -xzf "$WORK/$file" -C "$WORK" --no-same-owner || { echo "Архив повреждён. Ничего не изменено" >&2; return 1; }
    grep -q "^__version__ = \"$want\"" "$WORK/homebot/homebot/__init__.py" || { echo "В архиве другая версия. Ничего не изменено" >&2; return 1; }

    if [[ ! -f "$dest/.env" ]]; then
        bash "$WORK/homebot/deploy/install.sh" </dev/null
        return
    fi
    if [[ -f "$unit" ]] && ! cmp -s "$unit" "$WORK/homebot/deploy/homebot.service"; then
        copy="$dest.service.old"  # ваши правки службы не пропадут
        cp "$unit" "$copy"
        echo "Файл службы на сервере другой. Прежний сохранён: $copy"
    fi
    bash "$WORK/homebot/deploy/update.sh" --test </dev/null
}

main "$@"
