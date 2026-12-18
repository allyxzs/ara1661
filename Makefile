.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1661 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1661 demo
grafico:
	./bin/ara1661 grafico assets/grafico.svg
serve:
	./bin/ara1661 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1661 grafico assets/.grafico-check.svg
	diff assets/grafico.svg assets/.grafico-check.svg
	rm -f assets/.grafico-check.svg
	./bin/ara1661 demo > /dev/null
	./bin/ara1661 analyze exemplo/input.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__ assets/.grafico-check.svg
