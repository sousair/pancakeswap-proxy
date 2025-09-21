run:
	rm -rf dist && yarn run build && yarn run start

proto:
	rm -rf ./src/proto && mkdir -p ./src/proto && protoc \
		--plugin="protoc-gen-ts=./node_modules/.bin/protoc-gen-ts" \
		--plugin="protoc-gen-grpc=./node_modules/.bin/grpc_tools_node_protoc_plugin" \
		--js_out="import_style=commonjs,binary:./src" \
		--ts_out="service=grpc-node,mode=grpc-js:./src" \
		--grpc_out="grpc_js:./src" \
 		./proto/pancake_swap.proto
