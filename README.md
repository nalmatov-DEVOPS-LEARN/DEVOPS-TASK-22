# TASK 22

## For running

1. Connect postgresql:

```console
sudo docker network create devnet
```

```console
sudo docker run -d --name db \
  --network devnet \
  -e POSTGRES_USER=USERNAME \
  -e POSTGRES_PASSWORD=YOUR_PASSWORD \
  -e POSTGRES_DB=YOUR_DB \
  -p 5432:5432 \
  postgres:15
```

2. Run backend:

```console
sudo docker run -d --name backend \
  --network devnet \
  -p 8000:8000 \
  nalmatov/hello-backend
```

### Results

![Screenshot image](/images/results.png "Results screen")
