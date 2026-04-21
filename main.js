import * as Game from "/snake/game.js";
import * as View from "/snake/view.js";
import * as Controller from "/snake/controller.js";

const game = new Game.Game();
const view = new View.View(game);
const controller = new Controller.Controller(game, view);

window.Game = Game;
window.View = View;
window.Controller = Controller;
window.controller = controller;
