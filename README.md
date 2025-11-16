Plataforma Pro para Programar Jogos (2D & 3D)
============================================

Conteúdo: scaffold com backend em Java (Spring Boot) e frontend em React (Vite).

Como usar (desenvolvimento):
- Backend (Java/Spring Boot): abrir a pasta backend e importar como projeto Maven no seu IDE (IntelliJ/Eclipse).
  Com Java 17+, execute a classe Application.java (ou use `mvn spring-boot:run` se tiver Maven).
- Frontend (React + Vite): na pasta frontend, rode `npm install` e `npm run dev`.
- Docker: há um docker-compose.yml para rodar frontend e backend (backend expõe 8080, frontend 5173).

Observações:
- Este scaffold é uma base inicial. Para produção, adicione autenticação, banco de dados real, storage S3 e hardening no runner de código do usuário.
