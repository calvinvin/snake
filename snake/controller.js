export class Controller {
    game; view; currentDirection = null; timeoutID;

    constructor(game, view) {
        this.attachKeyboardControl();
        this.attachSwipeControl();
        this.game = game;
        this.view = view;
        this.go();
    }

    attachKeyboardControl() {
        window.addEventListener("keydown", this.keyboardControl);
    }

    keyboardControl(e) {
        const key = e.key;
        switch (key) {
            case "ArrowUp":
                this.controller.changeDirection("up");
                break;
            case "ArrowDown":
                this.controller.changeDirection("down");
                break;
            case "ArrowLeft":
                this.controller.changeDirection("left");
                break;
            case "ArrowRight":
                this.controller.changeDirection("right");
                break;
            default:
                break;
        }
    }

    attachSwipeControl() {
        let startX, startY, endX, endY, distX, distY, absX, absY, threshold = 30, direction = null;

        function handleTouchStart(e) {
            direction = null;
            startX = e.touches[0].screenX;
            startY = e.touches[0].screenY;
        }
        function handleTouchMove(e) {
            endX = e.touches[0].screenX;
            endY = e.touches[0].screenY;
        }

        function handleTouchEnd(e) {
            distX = endX - startX;
            distY = endY - startY;
            absX = Math.abs(distX);
            absY = Math.abs(distY);
            if (absX > absY && absX > threshold) {
                direction = distX > 0 ? "right" : "left";
            } else if (absX < absY && absY > threshold) {
                direction = distY > 0 ? "down" : "up";
            }
            // document.getElementById("test").innerText = `startX ${startX} startY ${startY} distX ${distX} distY ${distY} absX ${absX} absY ${absY} direction ${direction}`;
            if (direction !== null) {
                console.log(this);
                this.controller.changeDirection(direction);
            }
        }

        window.addEventListener("touchstart", handleTouchStart);
        window.addEventListener("touchmove", handleTouchMove);
        window.addEventListener("touchend", handleTouchEnd);
    }



    changeDirection(direction) {
        const nextBlock = this.game.getNewBlock(this.game.getHeadBlock(), direction);
        if (this.game.backward(nextBlock)) return;
        this.currentDirection = direction;
    }

    go(direction) {
        this.timeoutID = setTimeout(() => this.go(this.currentDirection), 100);
        if (!direction) return;
        const newBlock = this.game.getNewBlock(this.game.getHeadBlock(), direction);
        if (this.game.bumpFood(newBlock)) {
            this.game.eat(direction);
        } else if (this.game.bumpBody(newBlock)) {
            this.gameOver();
        } else {
            this.game.move(direction);
        }
        this.view.drawGame();
    }

    gameOver() {
        window.alert("Game Over!");
        clearTimeout(this.timeoutID);
        this.currentDirection = null;
        this.game = new Game.Game();
        this.view = new View.View(this.game);
        this.go();
    }
}
console.log(`controller.js imported.`);
