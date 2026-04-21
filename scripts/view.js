
export class View {
    BACKGROUND_COLOR = "#E3E3E3";
    BODY_COLOR = "#3E3E3E";
    FOOD_COLOR = "yellow";
    height;
    width;
    blocks = [];

    constructor(game) {
        this.game = game;
        for (let i = 0; i < this.game.GAME_SIZE; i++) {
            const tmp = [];
            for (let j = 0; j < this.game.GAME_SIZE; j++) {
                tmp.push(null);
            }
            this.blocks.push(tmp);
        }
        this.container = document.getElementById("game");
        this.container.style.backgroundColor = this.BACKGROUND_COLOR;
        this.container.style.position = "relative";
        this.container.style.setProperty("--GAME_SIZE", this.game.GAME_SIZE);
        const { width, height } = this.container.getBoundingClientRect();
        this.height = height;
        this.width = width;
        this.drawGame();
    }

    clearBlocks() {
        for (let i = 0; i < this.blocks.length; i++) {
            for (let j = 0; j < this.blocks[i].length; j++) {
                this.blocks[i][j] = null;
            }
        }
    }

    drawGame() {
        this.container.innerText = "";
        this.clearBlocks();
        for (let block of this.game.blocks) {
            const blockElement = this.drawBlock(block, this.BODY_COLOR);
            this.blocks[block[0]][block[1]] = blockElement;
        }
        for (let food of this.game.foods) {
            this.drawBlock(food, this.FOOD_COLOR);
        }
    }

    drawBlock(block, color) {
        const div = document.createElement("div");
        const { top, left } = this.blockToPosition(block);
        div.style.top = `${top}px`;
        div.style.left = `${left}px`;
        div.style.backgroundColor = color;
        div.style.height = `${this.height / this.game.GAME_SIZE + 1}px`;
        div.style.width = `${this.width / this.game.GAME_SIZE + 1}px`;
        div.style.position = "absolute";
        div.className = "block";
        this.container.appendChild(div);
        return div;
    }

    blockToPosition(block) {
        const [i, j] = block;
        const top = 0 + this.height / this.game.GAME_SIZE * i;
        const left = 0 + this.width / this.game.GAME_SIZE * j;
        return { top: top, left: left }
    }
}

console.log(`view.js imported.`);
