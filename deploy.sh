#!/bin/bash

# Exit script on any error
set -e

PEM_FILE="/Users/denniswinnepenninckx/Documents/keys/HATCH/quiz_2025/quiz.pem"
USER="ec2-user"
HOST="52.16.104.219"
DIST_FOLDER="dist"
REMOTE_DIR="/usr/share/nginx/html"
API_URL="http://$HOST:3000"


echo "Building..."
npm run build

echo "Uploading dist files to EC2 instance..."
scp -i "$PEM_FILE" -r "$DIST_FOLDER" "$USER@$HOST:/tmp/client"

ssh -i "$PEM_FILE" "$USER@$HOST" << EOF
  echo "Moving files to /usr/share/nginx/html"
  sudo rm -rf /usr/share/nginx/html/*
  sudo mv /tmp/client/dist/hatch-quiz-client/browser/* /usr/share/nginx/html
  echo "Adjusting permissions and restarting the web server..."
  sudo chown -R nginx:nginx $REMOTE_DIR
  sudo systemctl restart nginx
EOF

echo "Frontend deployment complete!"
