.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara1157 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara1157 demo

grafico:
	./bin/ara1157 grafico > assets/grafico.svg

serve:
	./bin/ara1157 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara1157 grafico > /tmp/ara1157-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1157-grafico-check.svg
	./bin/ara1157 demo > /dev/null
	./bin/ara1157 diary exemplo/diario.json > /dev/null

clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
