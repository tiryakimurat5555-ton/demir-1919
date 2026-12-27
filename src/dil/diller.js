// Dillerin küçük kuralları. zamir: oyuncunun kendisi ({0}, {0:d}, {0:a}, {0:s}, cümle başı). sen: üçüncü kişi yüklemi ikinci kişiye çevirir. son: son düzeltme
const TEKIL = { people: 'person', dice: 'die', pennies: 'penny', matches: 'match', penalties: 'penalty', 'men': 'man', tries: 'try', trophies: 'trophy', sixes: 'six', safeties: 'safety' };
export const DILLER = {
  en: {
    ad: 'English', ses: 'en-US', ve: 'and', kart: ['J', 'Q', 'K'], zamir: { 0: 'you', d: 'you', a: 'you', s: 'your', B: 'You' },
    iyelik: (x) => `${x}'s`,
    sen: (t) => t.replace(/\btheir\b/g, 'your').replace(/\bthey\b/g, 'you').replace(/^was\b/, 'were').replace(/^wasn't\b/, "weren't").replace(/^is\b/, 'are').replace(/^has\b/, 'have'),
    son: (t) => t.replace(/(^|[^\d.,:/-])1 (more |extra |left |new )?(cards|points|miles|credits|tiles|turns|games|players|people|dice|stones|pieces|tokens|checkers|discs|pairs|sets|tricks|letters|numbers|pawns|pips|kings|men|ships|shots|squares|shields|rounds|hands|matches|months|days|seconds|wins|scopas|deeds|penalties|tries|trophies|rerolls|units|requests|blanks|places|tables|times|voice messages|ones|twos|threes|fours|fives|sixes|jokers|drones|kittens|exploding kittens|checkers of yours|opponent's checkers|card plays|secret traps|safeties|minutes)\b/g, (_, o, s, n) => `${o}1 ${s || ''}${TEKIL[n] || n.replace(/s( of yours)?$/, '$1')}`)
      .replace(/(\b(?:[02-9]|\d\d+)) (pawn|rook|queen|knight|bishop)\b/g, '$1 $2s')
      .replace(/(There|there) are 1 /g, '$1 is 1 ').replace(/(\b1 (?:card|tile)) are left/g, '$1 is left').replace(/\b([Ss]cissors) (cut|decapitate)s\b/g, '$1 $2'),
  },
};
