const { expect } = require('chai');
const { ethers } = require('hardhat');

describe('Asset (JS)', function () {
  it('owner can mint and tokenURI stored', async function () {
    const [owner, addr1] = await ethers.getSigners();
    const Asset = await ethers.getContractFactory('Asset');
    const asset = await Asset.deploy();
    await asset.deployed();

    const uri = 'ipfs://test123';
    const tx = await asset.connect(owner).mint(addr1.address, uri);
    const receipt = await tx.wait();

    const tokenUri = await asset.tokenURI(0);
    expect(tokenUri).to.equal(uri);
  });

  it('non-owner cannot mint', async function () {
    const [owner, addr1] = await ethers.getSigners();
    const Asset = await ethers.getContractFactory('Asset');
    const asset = await Asset.deploy();
    await asset.deployed();

    await expect(asset.connect(addr1).mint(addr1.address, 'uri')).to.be.reverted;
  });
});
