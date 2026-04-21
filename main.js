import * as Game from "./scripts/game.js";
import * as View from "./scripts/view.js";
import * as Controller from "./scripts/controller.js";

const game = new Game.Game();
const view = new View.View(game);
const controller = new Controller.Controller(game, view);

window.Game = Game;
window.View = View;
window.Controller = Controller;
window.controller = controller;
