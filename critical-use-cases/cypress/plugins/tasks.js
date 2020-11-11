const { exec } = require('child_process');
const { promisify } = require('util');

const asyncExec = promisify(exec);

module.exports = on => {
  on('task', {
    'storage:reset': () =>
      asyncExec(
        'docker-compose run -T fpm bin/console database:table:truncate --force'
      ),
  });
};
