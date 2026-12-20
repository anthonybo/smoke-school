import { ribsSpread } from "@/lib/sim/review";
import { openingAnswer } from "./opening-answer";

describe("openingAnswer", () => {
  it("sorts a spread into the three opening answers", () => {
    expect(openingAnswer(8)).toBe("minutes");
    expect(openingAnswer(35)).toBe("half-hour");
    expect(openingAnswer(60)).toBe("hour-plus");
  });

  it("is 'an hour or more' for the spread the ribs step can produce", () => {
    expect(openingAnswer(ribsSpread().spreadMinutes)).toBe("hour-plus");
  });
});
