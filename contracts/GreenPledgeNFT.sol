// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract GreenPledgeNFT is ERC721URIStorage, Ownable {
    uint256 public tokenCount;

    constructor() ERC721("GreenPledge", "GRN") {}

    // Mint a new token with ERC721URIStorage tokenURI
    function mint(address to, string memory tokenURI) public returns (uint256) {
        tokenCount += 1;
        uint256 newId = tokenCount;
        _safeMint(to, newId);
        _setTokenURI(newId, tokenURI);
        return newId;
    }
}