const { buildModule } = require("@nomicfoundation/hardhat-ignition/modules");

module.exports = buildModule("SimpleToken", (m) => {
  const simpleToken = m.contract("SimpleToken", []);

  return { simpleToken };
});
