#!/bin/bash
echo "Backing up DB"
mongodump --uri=$MONGO_URI --archive=backup.gz --gzip
