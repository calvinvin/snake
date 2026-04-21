function randInt(low, high) {
    return low + Math.floor(Math.random() * (high - low + 1));
}

function randChoice(list) {
    return list[randInt(0, list.length - 1)];
}

export class Game {
    GAME_SIZE = 25;
    board = [];
    blocks = [];
    foods = [];

    constructor() {
        const firstBlock = [Math.floor(this.GAME_SIZE / 2), Math.floor(this.GAME_SIZE / 2)];
        for (let i = 0; i < this.GAME_SIZE; i++) {
            const row = [];
            for (let j = 0; j < this.GAME_SIZE; j++) {
                row.push(null);
            }
            this.board.push(row);
        };
        this.blocks.push(firstBlock);
        this.blockOnBoard(firstBlock);
        this.putFood();
    }

    putFood() {
        const emptyPosition = [];
        for (let i = 0; i < this.GAME_SIZE; i++) {
            for (let j = 0; j < this.GAME_SIZE; j++) {
                if (this.board[i][j] === null) {
                    emptyPosition.push([i, j]);
                }
            }
        }
        const foodBlock = randChoice(emptyPosition);
        this.foods.push(foodBlock);
    }

    blockOnBoard([i, j]) {
        this.board[i][j] = true;
    }
    blockOffBoard([i, j]) {
        this.board[i][j] = null;
    }

    bumpBody(newBlock) {
        return this.board[newBlock[0]][newBlock[1]] === true;
    }
    bumpFood(newBlock) {
        for (let food of this.foods) {
            if (food[0] === newBlock[0] && food[1] === newBlock[1]) {
                return true;
            }
        }
        return false;
    }
    backward(newBlock) {
        const secondBlock = this.blocks[this.blocks.length - 2];
        const result = this.blocks.length >= 2 && newBlock[0] === secondBlock[0] && newBlock[1] === secondBlock[1];
        return result;
    }

    move(direction) {
        const tailBlock = this.getTailBlock();
        const headBlock = this.getHeadBlock();
        const newBlock = this.getNewBlock(headBlock, direction);
        if (this.board[newBlock[0]][newBlock[1]] === true) {
            throw new Error();
        }
        this.blocks.shift();
        this.blocks.push(newBlock);
        this.blockOffBoard(tailBlock);
        this.blockOnBoard(newBlock);
    }

    eat(direction) {
        const headBlock = this.getHeadBlock();
        const newBlock = this.getNewBlock(headBlock, direction);
        this.blocks.push(newBlock);
        this.blockOnBoard(newBlock);
        this.foods = this.foods.filter(block => !(block[0] === newBlock[0] && block[1] === newBlock[1]));
        this.putFood();
    }

    getHeadBlock() {
        return this.blocks[this.blocks.length - 1];
    }
    getTailBlock() {
        return this.blocks[0];
    }

    getNewBlock(block, direction) {
        let newBlock = [...block];
        switch (direction) {
            case "up":
                newBlock[0] = (newBlock[0] - 1 + this.GAME_SIZE) % this.GAME_SIZE;
                break;
            case "down":
                newBlock[0] = (newBlock[0] + 1 + this.GAME_SIZE) % this.GAME_SIZE;
                break;
            case "left":
                newBlock[1] = (newBlock[1] - 1 + this.GAME_SIZE) % this.GAME_SIZE;
                break;
            case "right":
                newBlock[1] = (newBlock[1] + 1 + this.GAME_SIZE) % this.GAME_SIZE;
                break;
            default:
                throw new Error();
        }
        return newBlock;
    }
}

console.log(`game.js imported.`);
