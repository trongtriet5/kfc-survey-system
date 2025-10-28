@echo off
echo Starting MongoDB...
mongod --dbpath=./data/db --logpath=./data/mongodb.log
pause

