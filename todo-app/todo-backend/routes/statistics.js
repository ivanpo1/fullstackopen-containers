const express = require("express");
const router = express.Router();
const { getAsync } = require("../redis");

router.get("/", async (_, res) => {
  const added_todos = Number(await getAsync("added_todos"));
  res.send({ added_todos });
});

module.exports = router;
