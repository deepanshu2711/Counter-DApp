// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.28;

contract Counter {
    uint256 public count;

    function getCount() public view returns (uint256) {
        return count;
    }

    function inc() public {
        count = count + 1;
    }

    function dec() public {
        require(count > 0, "Count can not go below zero");
        count = count - 1;
    }
}
