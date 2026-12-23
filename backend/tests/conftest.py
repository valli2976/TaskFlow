import os
import tempfile

# Tests use a throwaway database, never your real taskflow.db
os.environ['DATABASE_URL'] = 'sqlite:///' + os.path.join(tempfile.mkdtemp(), 'test.db')
