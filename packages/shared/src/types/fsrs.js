"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Rating = exports.State = void 0;
var State;
(function (State) {
    State[State["New"] = 0] = "New";
    State[State["Learning"] = 1] = "Learning";
    State[State["Review"] = 2] = "Review";
    State[State["Relearning"] = 3] = "Relearning";
})(State || (exports.State = State = {}));
var Rating;
(function (Rating) {
    Rating[Rating["Again"] = 1] = "Again";
    Rating[Rating["Hard"] = 2] = "Hard";
    Rating[Rating["Good"] = 3] = "Good";
    Rating[Rating["Easy"] = 4] = "Easy";
})(Rating || (exports.Rating = Rating = {}));
//# sourceMappingURL=fsrs.js.map