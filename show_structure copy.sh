#!/bin/bash

# Функция для отображения структуры и содержимого
display_structure_and_content() {
    local dir="$1"
    local indent="$2"
    
    # Перебираем все элементы в директории
    for item in "$dir"/*; do
        # Пропускаем если файл не существует (случай пустой директории)
        [ ! -e "$item" ] && continue
        
        # Получаем только имя файла/папки
        local name=$(basename "$item")
        
        # Пропускаем . и ..
        if [[ "$name" == "." || "$name" == ".." ]]; then
            continue
        fi
        
        # Пропускаем node_modules и другие служебные папки
        if [[ "$name" == "node_modules" || "$name" == ".git" || "$name" == ".next" || "$name" == "dist" || "$name" == "build" || "$name" == ".vscode" ]]; then
            echo "${indent}├── $name [ПРОПУЩЕНО - СЛУЖЕБНАЯ ПАПКА]"
            continue
        fi
        
        # Выводим имя элемента с отступом
        if [ -d "$item" ]; then
            echo "${indent}📁 $name/"
        else
            echo "${indent}📄 $name"
        fi
        
        # Если это директория - рекурсивно обрабатываем (без ограничения глубины)
        if [ -d "$item" ]; then
            display_structure_and_content "$item" "$indent    "
        # Если это файл - выводим его содержимое
        elif [ -f "$item" ]; then
            echo "${indent}    ├── [СОДЕРЖИМОЕ ФАЙЛА: $name]"
            echo "${indent}    │"
            
            # Пытаемся прочитать файл, если он текстовый
            if [[ "$item" =~ \.(txt|sh|py|js|jsx|ts|tsx|vue|svelte|html|css|scss|sass|md|json|yml|yaml|xml|csv|log|config|env|tsx|jsx)$ ]] || \
               (command -v file >/dev/null 2>&1 && file "$item" | grep -q "text"); then
                # Нумеруем строки и добавляем отступ
                echo "${indent}    │   Строка | Содержимое"
                echo "${indent}    │   -------|-----------"
                local line_num=1
                
                # Читаем ВЕСЬ файл без ограничений
                while IFS= read -r line; do
                    printf "${indent}    │   %6d | %s\n" "$line_num" "$line"
                    ((line_num++))
                done < "$item"
            else
                echo "${indent}    │   [БИНАРНЫЙ ФАЙЛ ИЛИ НЕПОДДЕРЖИВАЕМЫЙ ФОРМАТ]"
            fi
            echo "${indent}    │"
            echo "${indent}    └── [КОНЕЦ ФАЙЛА: $name]"
        fi
    done
}

# Функция для преобразования путей Windows в формат Git Bash
convert_windows_path() {
    local path="$1"
    
    # Заменяем обратные слеши на прямые
    path="${path//\\//}"
    
    # Если путь начинается с C:/, D:/ и т.д. - преобразуем в /c/, /d/
    if [[ "$path" =~ ^[A-Za-z]:/ ]]; then
        local drive_letter=$(echo "${path:0:1}" | tr '[:upper:]' '[:lower:]')
        path="/$drive_letter${path:2}"
    fi
    
    echo "$path"
}

# Основная часть скрипта
main() {
    local target_dir=""
    local output_file="структура_src.txt"
    
    # Если путь передан как аргумент
    if [ -n "$1" ]; then
        target_dir="$1"
    else
        # Пробуем найти папку src автоматически
        if [ -d "./anivision/src" ]; then
            target_dir="./anivision/src"
        elif [ -d "./src" ]; then
            target_dir="./src"
        else
            echo "Ошибка: папка src не найдена."
            echo "Укажите путь к папке src:"
            echo "  ./скрипт.sh путь/к/src"
            exit 1
        fi
    fi
    
    # Преобразуем путь для Git Bash
    original_path="$target_dir"
    target_dir=$(convert_windows_path "$target_dir")
    
    echo "Исходный путь: $original_path"
    echo "Преобразованный путь: $target_dir"
    
    # Проверяем существование директории
    if [ ! -d "$target_dir" ]; then
        echo "❌ Ошибка: директория не существует: $target_dir"
        echo "Текущая папка: $(pwd)"
        echo ""
        echo "Попробуйте один из этих вариантов:"
        echo "1. Использовать относительный путь:"
        echo "   ./show_structure.sh anivision/src"
        echo "2. Использовать другой формат пути:"
        echo "   ./show_structure.sh \"C:/Users/kattl/OneDrive/Рабочий стол/всякая хуитень/Anivizion 3.0 — копия/anivision/src\""
        echo "3. Перейти в папку и запустить без аргументов:"
        echo "   cd \"anivision\" && ./show_structure.sh"
        exit 1
    fi
    
    echo "✅ Папка найдена: $target_dir"
    echo "Глубина анализа: РЕКУРСИВНО все вложенные папки"
    echo "Пропускаются: node_modules, .git, .next, dist, build, .vscode"
    echo "ВНИМАНИЕ: Все файлы читаются ПОЛНОСТЬЮ без ограничений по размеру"
    echo "======================================"
    echo ""
    
    # Если указан файл для вывода, перенаправляем вывод
    if [ -n "$2" ]; then
        output_file="$2"
    fi
    
    {
        echo "Анализ папки: $(basename "$target_dir")"
        echo "Полный путь: $(cd "$target_dir" && pwd)"
        echo "Дата анализа: $(date)"
        echo "Система: $(uname -s) $(uname -r)"
        echo "======================================"
        echo ""
        display_structure_and_content "$target_dir" ""
    } > "$output_file"
    
    echo "✅ Результат сохранен в файл: $output_file"
    
    # Проверяем размер файла
    if [ -f "$output_file" ]; then
        echo "📊 Размер файла: $(du -h "$output_file" | cut -f1)"
        echo "📄 Количество строк в отчете: $(wc -l < "$output_file")"
    else
        echo "⚠️  Файл отчета не был создан!"
    fi
}

# Запуск
main "$@"