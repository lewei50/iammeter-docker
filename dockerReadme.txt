IAMMETER Local Server 2.6

Build from this directory

    docker build -t iammeter/local:2.6 .

Run with persistent storage on the Docker host

    docker run -d --name iammeter-local -p 127.0.0.1:5050:5050 -v iammeter-data:/app/data iammeter/local:2.6

Open http://127.0.0.1:5050/ on the Docker host.
Change the initial account and datalogger passwords before allowing remote access.
Keep the data volume and its backups private.
Demo access is disabled by default. Use a separate instance with synthetic data for a public demo.
