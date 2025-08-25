import { casinoContent } from '../casinoContent';

describe('Casino Content', () => {
  test('should have valid casino content structure', () => {
    expect(casinoContent).toBeDefined();
    expect(casinoContent.casinoGames).toBeInstanceOf(Array);
    expect(casinoContent.promotions).toBeInstanceOf(Array);
    expect(casinoContent.casinoNews).toBeInstanceOf(Array);
    expect(casinoContent.casinoGames.length).toBeGreaterThan(0);
  });
});