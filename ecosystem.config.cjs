module.exports = {
  apps: [
    {
      name: 'staatslabor',
      cwd: __dirname,
      script: 'node_modules/next/dist/bin/next',
      args: 'start -H 127.0.0.1 -p 3017',
      instances: 1,
      exec_mode: 'fork',
      autorestart: true,
      max_memory_restart: '750M',
      env: {
        NODE_ENV: 'production',
        PAYLOAD_RUN_MIGRATIONS: 'true',
      },
    },
  ],
}
