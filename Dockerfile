Dockerfile

FROM node:22-alpine
WORKDIR /app
# Utilisation de npm ci pour une installation propre et sécurisée
COPY src/package.json ./
RUN npm ci --only=production && npm cache clean --force

# Utilisateur non-root pour l'exécution
RUN addgroup -g 1001 nodejs && \
    adduser -S nodejs -u 1001 && \
    chown -R nodejs:nodejs /app
USER nodejs

COPY src/ ./
EXPOSE 3000

# Ajout d'un HEALTHCHECK (vérification de la bonne santé du conteneur)
HEALTHCHECK --interval=30s --timeout=3s CMD node -e "require('http').get('http://localhost:3000/health', (r) => process.exit(r.statusCode !== 200 ? 1 : 0))"

CMD ["node", "server.js"]
