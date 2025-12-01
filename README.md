# Nest Microservices Demo (products)

This monorepo showcases product create/list across multiple transports (TCP, Redis, RabbitMQ, NATS, MQTT, Kafka, gRPC) with a single HTTP API gateway.

## Prerequisites
- pnpm
- Docker (for brokers) — see `docker-compose.yml`

## Quick start
```bash
pnpm install
docker compose up -d   # starts redis, rabbitmq, nats, kafka, mqtt
```

Start services (new shell per process):
```bash
# gateways
pnpm --filter api-gateway dev

# transports
pnpm --filter product-tcp dev
pnpm --filter product-redis dev
pnpm --filter product-rmq dev
pnpm --filter product-nats dev
pnpm --filter product-mqtt dev
pnpm --filter product-kafka dev
pnpm --filter product-grpc dev
```

Ports/URLs (override via env):
- API Gateway HTTP: `localhost:3000`
- TCP: `0.0.0.0:4001`
- Redis: `redis://localhost:6379`
- RabbitMQ: `amqp://localhost:5672` (queue `products_queue`)
- NATS: `nats://localhost:4222`
- MQTT: `mqtt://localhost:1883`
- Kafka: `localhost:9092` (topic `products`)
- gRPC: `localhost:50051`

## HTTP endpoints (API Gateway)
- Create product: `POST /products/{transport}` body `{ "name": "Item", "price": 10 }`
- List products: `GET /products/{transport}`

`{transport}` one of: `tcp`, `redis`, `rmq`, `nats`, `mqtt`, `kafka`, `grpc`.

Each transport keeps its own in-memory store (shared DTOs/patterns in `libs/shared`).
