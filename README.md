# Auth Gateway
================

## Description
------------

Auth Gateway is a lightweight, secure authentication gateway designed to simplify the process of managing user authentication across multiple applications and services. It provides a centralized authentication mechanism, allowing developers to easily integrate authentication into their applications without having to manage user credentials themselves.

## Features
------------

* **Multi-Protocol Support**: Auth Gateway supports multiple authentication protocols, including OAuth 2.0, OpenID Connect, and JWT-based authentication.
* **Scalable and Secure**: Built using a microservices architecture, Auth Gateway is designed to scale horizontally and handle high traffic volumes. It also includes robust security features to protect user data and prevent unauthorized access.
* **Customizable**: Auth Gateway provides a flexible API for customizing authentication workflows and integrating with external services.
* **Multi-Realm Support**: Auth Gateway supports multiple realms, allowing developers to manage separate authentication domains for different applications or services.

## Technologies Used
-------------------

* **Programming Language**: Java 11
* **Framework**: Spring Boot
* **Database**: PostgreSQL
* **Authentication Framework**: OAuth 2.0, OpenID Connect, and JWT
* **Containerization**: Docker

## Installation
------------

### Prerequisites

* Java 11 installed on the system
* Docker installed on the system
* PostgreSQL installed on the system (optional)

### Steps

1. Clone the repository using Git: `git clone https://github.com/auth-gateway/auth-gateway.git`
2. Build the project using Maven: `mvn clean package`
3. Create a Docker image: `docker build -t auth-gateway.`
4. Run the Docker container: `docker run -p 8080:8080 auth-gateway`
5. Configure the database connection (optional): `docker exec -it auth-gateway psql -U <username> -d <database_name>`

### Environment Variables

| Variable | Description |
| --- | --- |
| `AUTH_GATEWAY_DB_URL` | Database connection URL |
| `AUTH_GATEWAY_DB_USERNAME` | Database username |
| `AUTH_GATEWAY_DB_PASSWORD` | Database password |
| `AUTH_GATEWAY_REALM` | Authentication realm |

### Example Usage

1. Register a new user: `curl -X POST -H "Content-Type: application/json" -d '{"username": "john", "password": "password"}' http://localhost:8080/register`
2. Authenticate a user: `curl -X POST -H "Content-Type: application/json" -d '{"username": "john", "password": "password"}' http://localhost:8080/authenticate`
3. Obtain an access token: `curl -X POST -H "Content-Type: application/json" -d '{"grant_type": "password", "username": "john", "password": "password"}' http://localhost:8080/token`