#!/bin/sh
# 여러 파일과 Three.js를 app.js 하나로 묶는다. 쓰는 법: tools/build.sh 40 (index.html의 v=숫자도 함께 바꾼다)
set -e
cd "$(dirname "$0")"
[ -d node_modules ] || npm ci
if [ -n "$1" ]; then sed -i.old -E "s/([?& ]v)=[0-9]+/\1=$1/g" ../index.html && rm ../index.html.old; fi
# 겨울만 쓰므로 다른 계절 파일은 묶지 않는다
NODE_PATH="$PWD/node_modules" node_modules/.bin/esbuild ../wish.js --bundle --minify --format=esm --target=es2022,safari16.4 --charset=utf8 --legal-comments=eof \
  --external:./field.js --external:./spring.js --external:./summer.js --external:./autumn.js --outfile=../app.js
