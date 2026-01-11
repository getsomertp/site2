#!/bin/bash
read -p "Confirm reset DB? (yes): " confirm
if [ "$confirm" = "yes" ]; then
  mongo $MONGO_URI --eval "db.dropDatabase()"
  echo "✔ DB reset"
fi
