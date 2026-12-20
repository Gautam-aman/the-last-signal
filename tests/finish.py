exec(Path('tests/world.py').read_text())
exec(Path('tests/racing.py').read_text().split('\n',1)[1])
