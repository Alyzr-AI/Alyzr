// The Alyzr clay world: two overlapping logo blocks, a small landscape and one mascot, drawn by ray marching.
// LAYER (set by render.html) picks what is drawn:
//   0 far hills, 1 the two blocks and the ground, 2 near ground, 3 mascot, 4 cloud,
//   10 content videos, 11 ad videos, 12 claymation, 13 mascot world, 14 scheduling,
//   15 the steps (VAR 0..4), 16 the three plans (VAR 0..2), 17 video types (VAR 0..6) and the studio line (VAR 7),
//   18 the footer: one letter of the name each (VAR 0..4), the ground under them (VAR 5), 19 the night world,
//   20 rooms behind the films (VAR 0 workshop, 1 town, 2 film studio, 3 living room),
//   21 film scenes (VAR 0 television, 1 coffee, 2 a brief arrives, 3 the billboard, 4 the whole team),
//   22 the top bar and picture frames (VAR 0 the logo, 1 a pebble, 2 a frame for tall videos),
//   23 the four agents, dressed for their work (VAR 0 Growth Director, 1 Strategy, 2 Video, 3 Social).
// FILM 1 swaps the small stand under a set for a wooden table, ready to put in front of a room.
#ifndef FILM
#define FILM 0
#endif
precision highp float;
uniform vec2 uSize;      // full picture, in pixels
uniform vec2 uOffset;    // this tile's bottom-left corner inside the full picture
uniform vec4 uRect;      // part of the layer frame to draw: x, y, w, h in 0..1
uniform float uSeed;     // changes the hand-made wobble a little from pose to pose
uniform vec4 uPose;      // squash, lean, hop, hat tilt
uniform vec4 uPose2;     // left arm, right arm, eyes closed (0..1), look left/right
uniform vec4 uCam;       // yaw, pitch, frame width, frame height
uniform vec2 uAim;       // point the camera looks at (x, y)
uniform float uT;        // 0..1, position in a looping scene
uniform float uVar;      // which version of a scene
uniform float uWho;      // which character: 0 block hat, 1 sprout, 2 party cone, 3 headphones
uniform float uMorph;    // 0 = a lump of clay, 1 = the finished character
uniform vec4 uFace;    // mouth open (0..1), eyebrows (0 = none), eye size (added), look up/down
uniform float uDist;     // distance of the camera: a small number is a wide lens close by
uniform vec4 uDrop;      // amber block lift, squash; indigo block lift, squash (for the film)

const vec3 AMBER = vec3(1.0, .43, .012);
const vec3 INDIGO = vec3(.125, .133, .88);
const vec3 CREAM = vec3(.86, .735, .585);
const vec3 INK = vec3(.012, .011, .02);

float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float hash3(vec3 p){ p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float noise(vec3 x){
  vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f);
  return mix(mix(mix(hash3(i), hash3(i + vec3(1,0,0)), f.x), mix(hash3(i + vec3(0,1,0)), hash3(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(hash3(i + vec3(0,0,1)), hash3(i + vec3(1,0,1)), f.x), mix(hash3(i + vec3(0,1,1)), hash3(i + vec3(1,1,1)), f.x), f.y), f.z);
}
mat2 rot(float a){ float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }
float smin(float a, float b, float k){ float h = max(k - abs(a - b), 0.) / k; return min(a, b) - h * h * k * .25; }
float smax(float a, float b, float k){ return -smin(-a, -b, k); }
float ball(vec3 p, vec3 r){ float k = length(p / r); return k * (k - 1.) / length(p / (r * r)); }
float cap(vec3 p, vec3 a, vec3 b, float r){ vec3 pa = p - a, ba = b - a; return length(pa - ba * clamp(dot(pa, ba) / dot(ba, ba), 0., 1.)) - r; }
float box2(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return min(max(q.x, q.y), 0.) + length(max(q, 0.)) - r; }
// A block with the logo's big corners, pillowed towards the front and back.
float block(vec3 p, vec3 b, float r, float e){ vec2 d = vec2(box2(p.xy, b.xy, r), abs(p.z) - b.z) + e; return min(max(d.x, d.y), 0.) + length(max(d, 0.)) - e; }
// The logo's overlap: square top-right and bottom-left corners, round top-left and bottom-right ones.
float leaf(vec2 p, float h, float r){ float R = p.x * p.y < 0. ? r : .22; return box2(p, vec2(h), R); }

vec2 pick(vec2 a, vec2 b){ return a.x < b.x ? a : b; }

vec2 tree(vec3 p, float s, float m){
  p /= s;
  vec2 r = vec2(cap(p, vec3(0), vec3(.03, .75, 0), .085), 3.);
  float top = smin(ball(p - vec3(0, 1.05, 0), vec3(.46, .5, .44)), ball(p - vec3(.2, .82, .1), vec3(.3)), .15);
  r = pick(r, vec2(top, m)); r.x *= s; return r;
}

#if LAYER == 3 || LAYER >= 10
vec2 mascot(vec3 p, float who, vec4 P, vec4 A){
  float sq = P.x;
  p.y -= P.z;
  p.xy = rot(P.y) * p.xy;
  vec3 s = vec3(1. + sq * .5, 1. - sq, 1. + sq * .5);
  vec3 q = p / s;
  float skin = who < .5 ? 1. : who < 1.5 ? 11. : who < 2.5 ? 3. : 2.;
  // Body: one soft lump, wider at the bottom.
  float d = block(q - vec3(0, .98, 0), vec3(.70 - .07 * q.y, .74, .50), .52, .34);
  // Feet and arms, pressed on.
  d = smin(d, ball(q - vec3(-.34, .13, .12), vec3(.27, .17, .34)), .12);
  d = smin(d, ball(q - vec3(.34, .13, .12), vec3(.27, .17, .34)), .12);
  vec3 al = vec3(-.62, 1.0, .1), ar = vec3(.62, 1.0, .1);
  d = smin(d, cap(q, al, al + .52 * vec3(-cos(A.x), sin(A.x), .18), .145), .14);
  d = smin(d, cap(q, ar, ar + .52 * vec3(cos(A.y), sin(A.y), .18), .145), .14);
  vec2 r = vec2(d, skin);
  // Face: eyes, cheeks and a smile.
  float look = A.w * .07;
  vec3 f = q - vec3(look, 1.16, .53); f.x = abs(f.x) - .25;
  // Closed eyes are two happy arcs.
  float eye = A.z < .5 ? ball(f, vec3(.078, .115, .055) * (1. + uFace.z)) : max(length(vec2(length(f.xy + vec2(0, .03)) - .08, f.z)) - .024, -f.y - .02);
#if LAYER == 3 || LAYER == 21 || LAYER == 23 || (LAYER == 16 && VAR == 2)
  if (who > 2.5) { r = pick(r, vec2(ball(f, vec3(.155, .18, .05)), 6.)); eye = A.z < .5 ? ball(f - vec3(0, 0, .035), vec3(.078, .1, .05)) : max(length(vec2(length(f.xy + vec2(0, .03)) - .08, f.z - .05)) - .024, -f.y - .02); }
#endif
  r = pick(r, vec2(eye, 4.));
  if (A.z < .5) r = pick(r, vec2(length(q - vec3(look - .25 - .022, 1.2, who > 2.5 ? .61 : .585)) - .022, 6.)), r = pick(r, vec2(length(q - vec3(look + .25 - .022, 1.2, who > 2.5 ? .61 : .585)) - .022, 6.));
  vec3 c = q - vec3(look, .99, .505); c.x = abs(c.x) - .43;
  r = pick(r, vec2(ball(c, vec3(.1, .068, .05)), 5.));
  vec3 m = q - vec3(look, 1.06, .545);
  if (uFace.x > .01) {   // talking
    float o = uFace.x; vec3 k = m + vec3(0, .06, .005);
    r = pick(r, vec2(ball(k, vec3(.135 - .02 * o, .03 + .1 * o, .045)), 4.));
    r = pick(r, vec2(ball(k + vec3(0, .055 * o, -.018), vec3(.085, .05 * o + .005, .035)), 5.));
  } else r = pick(r, vec2(max(length(vec2(length(m.xy) - .105, m.z)) - .021, m.y + .045), 4.));
  if (uFace.y > .01) { vec3 b = f - vec3(0, .17 + .1 * uFace.y, -.015); r = pick(r, vec2(max(length(vec2(length(b.xy + vec2(0, .1)) - .12, b.z)) - .02, abs(b.x) - .075), 4.)); }
  // Hats. The agents bring their own, see agent().
#if LAYER != 23
  if (who < .5) {        // the logo's second block, worn at an angle
    vec3 h = q - vec3(.16, 1.86, -.02); h.xy = rot(.2 + P.w) * h.xy;
    r = pick(r, vec2(block(h, vec3(.44, .36, .40), .22, .16), 2.));
    r = pick(r, vec2(length(h - vec3(.05, .43, 0)) - .135, 3.));
  }
#if LAYER == 3 || LAYER == 21 || (LAYER == 16 && VAR == 2) || (LAYER == 15 && VAR == 3)
  else if (who < 1.5) { // a sprout
    vec3 h = q - vec3(0, 1.66, 0); h.xy = rot(P.w * 1.5) * h.xy;
    r = pick(r, vec2(cap(h, vec3(0), vec3(.02, .36, 0), .05), 10.));
    vec3 l = h - vec3(.02, .42, 0); l.x = abs(l.x) - .24; l.xy = rot(.45) * l.xy;
    r = pick(r, vec2(ball(l, vec3(.27, .13, .11)), 1.));
  }
#endif
#if LAYER == 3 || LAYER == 21 || (LAYER == 16 && VAR == 0)
  else if (who < 2.5) { // a party cone
    vec3 h = q - vec3(.06, 1.64, 0); h.xy = rot(.14 + P.w) * h.xy;
    float cone = max((length(h.xz) - .42 * (1. - h.y / .95)) * .9, -h.y) - .05;
    r = pick(r, vec2(cone, fract(h.y * 2.6 + .1) < .5 ? 2. : 1.));
    r = pick(r, vec2(length(h - vec3(0, .98, 0)) - .13, 5.));
  }
#endif
#if LAYER == 3 || LAYER == 21 || (LAYER == 16 && VAR == 2)
  else {               // headphones
    vec3 h = q - vec3(0, 1.22, .02);
    float band = max(length(vec2(length(h.xy * vec2(1., .92)) - .77, h.z)) - .075, -h.y);
    h.x = abs(h.x) - .72;
    r = pick(r, vec2(band, 1.)); r = pick(r, vec2(ball(h, vec3(.16, .27, .25)), 1.));
  }
#endif
#endif
  if (uMorph < .999) {
    float lump = ball(p - vec3(.05, .62, .05), vec3(.85, .64, .72));
    r = vec2(mix(lump, r.x, uMorph), uMorph > .8 ? r.y : skin);
  }
  r.x *= .8 * min(s.y, 1.);
  return r;
}
#endif

#if LAYER >= 10
float slab(vec3 p, vec3 b, float r){ return block((p + vec3(0, b.y, 0)).xzy, b.xzy, r, min(.2, b.y * .8)); }
// What a set stands on: its own small stand, or a table in the films.
vec2 stand(vec3 p, vec3 b, float r, float m){
#if FILM
  return vec2(smax(p.y, -p.z - 3.3, .3), 15.);
#else
  return vec2(slab(p, b, r), m);
#endif
}
float rod(vec3 p, float r, float h){ vec2 d = vec2(length(p.xy) - r, abs(p.z) - h) + .06; return min(max(d.x, d.y), 0.) + length(max(d, 0.)) - .06; }
float tri(vec3 p, float s){ p /= s; float d = max(-p.x - .32, abs(p.y) * .866 + p.x * .5 - .34); vec2 w = vec2(d, abs(p.z) - .1); return (min(max(w.x, w.y), 0.) + length(max(w, 0.)) - .12) * s; }
float dot2(vec2 v){ return dot(v, v); }
float heart(vec3 p, float s){
  p /= s; p.x = abs(p.x); p.y += .5; float d;
  if (p.y + p.x > 1.) d = sqrt(dot2(p.xy - vec2(.25, .75))) - .3536;
  else d = sqrt(min(dot2(p.xy - vec2(0., 1.)), dot2(p.xy - .5 * max(p.x + p.y, 0.)))) * sign(p.x - p.y);
  vec2 w = vec2(d + .06, abs(p.z) - .1); return (min(max(w.x, w.y), 0.) + length(max(w, 0.)) - .13) * s * .9;
}
vec2 movieCamera(vec3 p){
  vec2 r = vec2(block(p, vec3(.75, .5, .4), .2, .15), 2.);
  r = pick(r, vec2(rod((p - vec3(-.95, 0, 0)).zyx, .3, .32), 3.));
  r = pick(r, vec2(rod((p - vec3(-1.27, 0, 0)).zyx, .2, .06), 4.));
  vec3 a = p - vec3(-.36, .86, 0), b = p - vec3(.46, .82, 0);
  float w = uT * 6.2832 / 3.;
  a.xy = rot(w) * a.xy; b.xy = rot(w) * b.xy;
  for (int i = 0; i < 2; i++) {
    vec3 q = i == 0 ? a : b; float k = i == 0 ? 1. : .84;
    float holes = 1e3; vec2 h = q.xy;
    for (int j = 0; j < 3; j++) { holes = min(holes, length(h - vec2(0, .24 * k)) - .1); h = rot(2.0944) * h; }
    r = pick(r, vec2(smax(rod(q, .46 * k, .15), -holes, .04), 1.));
  }
  return r;
}
vec2 clapper(vec3 p, float open){
  vec2 r = vec2(block(p, vec3(.95, .62, .1), .12, .08), 2.);
  r = pick(r, vec2(tri(p - vec3(0, -.08, .13), .55), 3.));
  vec3 q = p - vec3(-.92, .72, 0); q.xy = rot(-open) * q.xy; q -= vec3(.92, .06, 0);
  return pick(r, vec2(block(q, vec3(.95, .15, .12), .08, .06), fract(q.x * 1.9 + q.y * 1.2) < .5 ? 3. : 4.));
}
vec2 calendar(vec3 p, float t){
  vec2 r = vec2(block(p, vec3(2.3, 1.9, .2), .4, .16), 3.);
  r = pick(r, vec2(block(p - vec3(0, 1.5, .06), vec3(2.3, .42, .24), .34, .16), 2.));
  vec3 k = p - vec3(0, 1.98, .06); k.x = abs(k.x) - 1.2; r = pick(r, vec2(cap(k, vec3(0, -.2, .1), vec3(0, .2, .1), .1), 10.));
  vec2 g = p.xy - vec2(0, -.42), id = clamp(floor(g / vec2(1.02, .92) + vec2(2., 1.5)), vec2(0), vec2(3, 2));
  vec2 c = g - (id - vec2(1.5, 1.)) * vec2(1.02, .92);
  float n = (2. - id.y) * 4. + id.x, on = step(n + .5, t * 13.), now = step(abs(n - floor(t * 13. - .5)), .5) * on;
  float s = mix(.3, mix(.38, .45, now), on);
  float kind = mod(n, 3.);
  r = pick(r, vec2(block(vec3(c, p.z - .24 - .07 * on - .1 * now), vec3(s, s * .86, mix(.05, .13, on)), .16, .05), on < .5 ? 12. : kind < .5 ? 1. : kind < 1.5 ? 2. : 10.));
  if (on > .5 && kind < 1.5) r = pick(r, vec2(tri(vec3(c, p.z - .42 - .1 * now), .3), 3.));
  return r;
}
vec2 rocket(vec3 p){
  float rad = .62 * sqrt(max(1. - pow(abs(p.y - .2) / 1.75, 2.2), 0.));
  float body = ball(p - vec3(0, .3, 0), vec3(.68, 1.75, .68)); body = smax(body, -p.y - .85, .15);
  vec2 r = vec2(body, p.y > 1.15 ? 2. : 3.);
  vec3 q = p; q.x = abs(q.x);
  r = pick(r, vec2(block(q - vec3(.72, -.62, 0), vec3(.3, .5, .1), .22, .08), 2.));
  r = pick(r, vec2(rod(p - vec3(0, .55, .56), .29, .1), 2.)); r = pick(r, vec2(ball(p - vec3(0, .55, .66), vec3(.19, .19, .08)), 11.));
  float fl = 1. + .22 * sin(uT * 12.566);
  r = pick(r, vec2(ball(p - vec3(0, -1.15, 0), vec3(.34, .62 * fl, .34)), 5.)); r = pick(r, vec2(ball(p - vec3(0, -1.0, .12), vec3(.2, .4 * fl, .28)), 10.));
  return r;
}
#endif

#if LAYER == 23
vec2 dye(vec2 r, float from, float to){ return abs(r.y - from) < .5 ? vec2(r.x, to) : r; }
// What an agent wears and holds. Same squash, lean and hop as mascot(), so everything moves with the body.
vec2 agent(vec3 p, vec4 P, vec4 A){
  vec2 r = mascot(p, float(VAR), P, A);
  p.y -= P.z; p.xy = rot(P.y) * p.xy;
  vec3 s = vec3(1. + P.x * .5, 1. - P.x, 1. + P.x * .5), q = p / s;
  float body = block(q - vec3(0, .98, 0), vec3(.70 - .07 * q.y, .74, .50), .52, .34);
  // The hands, and how far each arm is lifted.
  vec3 hl = q - vec3(-.62, 1.0, .1) - .56 * vec3(-cos(A.x), sin(A.x), .18);
  vec3 hr = q - vec3(.62, 1.0, .1) - .56 * vec3(cos(A.y), sin(A.y), .18);
  vec2 k = vec2(1e3, 0.);
#if VAR == 0
  // Growth Director: beret, scarf and a megaphone.
  vec3 h = q - vec3(-.06, 1.7, -.02); h.xy = rot(-.2 + P.w) * h.xy;
  k = pick(k, vec2(smin(ball(h - vec3(-.07, .13, 0), vec3(.8, .25, .66)), rod(h.xzy, .52, .1), .1), 2.));
  k = pick(k, vec2(cap(h, vec3(-.07, .34, 0), vec3(-.03, .5, 0), .06), 2.));
  k = pick(k, vec2(smax(body - .075, abs(q.y - .73 - .05 * q.x) - .1, .08), 5.));
  vec3 t = q - vec3(.24, .72, .6); t.xy = rot(-.16) * t.xy;
  k = pick(k, vec2(ball(t, vec3(.14, .12, .1)), 5.)); k = pick(k, vec2(block(t - vec3(0, -.26, -.01), vec3(.12, .25, .06), .07, .05), 5.));
  vec3 m = hr - vec3(.12, .2, .16); m.xy = rot(-.3 - A.y * .5) * m.xy; m.xz = rot(.75) * m.xz; m /= .48;
  float cr = mix(.26, .98, clamp((m.x + .8) / 1.7, 0., 1.)), horn = max((length(m.yz) - cr) * .86, abs(m.x - .05) - .85) - .06;
  k = pick(k, vec2(smax(horn, -max((length(m.yz) - cr + .2) * .86, .3 - m.x), .08) * .48, 3.));
  k = pick(k, vec2(max(length(m.yz) - cr + .14, abs(m.x - .3) - .08) * .35, 5.));
  k = pick(k, vec2(ball(m - vec3(-.95, 0, 0), vec3(.28, .38, .38)) * .48, 2.));
#elif VAR == 1
  // Strategy Agent: round glasses, a sprout, a big pencil and a script.
  vec3 h = q - vec3(0, 1.66, 0); h.xy = rot(P.w * 1.5) * h.xy;
  k = pick(k, vec2(cap(h, vec3(0), vec3(.02, .36, 0), .05), 10.));
  vec3 l = h - vec3(.02, .42, 0); l.x = abs(l.x) - .24; l.xy = rot(.45) * l.xy; k = pick(k, vec2(ball(l, vec3(.27, .13, .11)), 1.));
  vec3 g = q - vec3(A.w * .07, 1.19, .6); float gx = abs(g.x);
  k = pick(k, vec2(length(vec2(length(vec2(gx - .26, g.y)) - .182, g.z)) - .032, 20.));
  k = pick(k, vec2(cap(vec3(gx, g.yz), vec3(0, .04, .02), vec3(.07, .03, 0), .03), 20.));
  k = pick(k, vec2(cap(vec3(gx, g.yz), vec3(.46, .03, 0), vec3(.68, .04, -.4), .03), 20.));
  vec3 m = hr - vec3(.05, .28, .18); m.xy = rot(.22 - A.y * .35) * m.xy;
  k = pick(k, vec2(rod(m.xzy, .135, .56), 1.)); k = pick(k, vec2(rod((m - vec3(0, -.62, 0)).xzy, .145, .09), 3.)); k = pick(k, vec2(rod((m - vec3(0, -.77, 0)).xzy, .135, .11), 5.));
  vec3 n = m - vec3(0, .53, 0); k = pick(k, vec2(max((length(n.xz) - .15 * (1. - n.y / .36)) * .9, -n.y) - .01, n.y > .22 ? 20. : 3.));
  vec3 b = hl - vec3(-.2, .16, .2); b.xy = rot(-.16 + A.x * .35) * b.xy; b.xz = rot(-.25) * b.xz;
  k = pick(k, vec2(block(b, vec3(.5, .64, .07), .12, .05), 2.)); k = pick(k, vec2(block(b - vec3(0, -.05, .07), vec3(.42, .52, .04), .06, .03), 13.));
  k = pick(k, vec2(block(b - vec3(0, .58, .09), vec3(.2, .09, .07), .05, .04), 1.));
  vec3 n2 = b - vec3(0, 0, .115); for (int i = 0; i < 4; i++) { float f = float(i); k = pick(k, vec2(cap(n2, vec3(-.28, .26 - .19 * f, 0), vec3(i == 0 ? .06 : i == 3 ? -.02 : .27, .26 - .19 * f, 0), i == 0 ? .042 : .026), i == 0 ? 5. : 20.)); }
#elif VAR == 2
  // Video Agent: a cap, a film camera and a clapperboard.
  vec3 h = q - vec3(.0, 1.56, .0); h.xy = rot(.1 + P.w) * h.xy;
  k = pick(k, vec2(smax(ball(h, vec3(.72, .5, .62)), -h.y, .06), 1.)); k = pick(k, vec2(ball(h - vec3(0, .5, 0), vec3(.1, .07, .1)), 5.));
  vec3 br = h - vec3(.1, .02, .74); br.yz = rot(.3) * br.yz; k = pick(k, vec2(smax(length(br.xz / vec2(1.2, 1.)) - .5, abs(br.y + .22 * br.x * br.x) - .045, .05) * .85, 5.));
  vec3 m = hr - vec3(.24, .26, .2); m.xy = rot(-.06 - A.y * .3) * m.xy; m.x = -m.x; m.xz = rot(-.75) * m.xz; vec2 c = movieCamera(m / .46); c.x *= .46;
  k = pick(k, dye(c, 2., 5.));
  vec3 b = hl - vec3(-.2, .16, .22); b.xy = rot(-.14 + A.x * .35) * b.xy; b.xz = rot(-.2) * b.xz;
  c = clapper(b / .56, .16 + .5 * clamp(A.x, 0., 1.)); c.x *= .56; k = pick(k, dye(dye(c, 4., 20.), 2., 20.));
#else
  // Social Agent: a headset, a phone, a page of the calendar.
  vec3 h = q - vec3(0, 1.22, .02);
  k = pick(k, vec2(max(length(vec2(length(h.xy * vec2(1., .92)) - .77, h.z)) - .075, -h.y), 3.)); vec3 e = h; e.x = abs(e.x) - .72; k = pick(k, vec2(ball(e, vec3(.16, .27, .25)), 3.));
  k = pick(k, vec2(smin(cap(q, vec3(-.76, 1.05, .16), vec3(-.62, .82, .5), .035), cap(q, vec3(-.62, .82, .5), vec3(-.36, .8, .64), .035), .05), 20.)); k = pick(k, vec2(ball(q - vec3(-.3, .8, .66), vec3(.11, .08, .08)), 5.));
  vec3 m = hr - vec3(.14, .3, .2); m.xy = rot(-.16 - A.y * .3) * m.xy; m.xz = rot(.2) * m.xz;
  k = pick(k, vec2(block(m, vec3(.37, .66, .08), .13, .06), 20.)); k = pick(k, vec2(block(m - vec3(0, .02, .07), vec3(.3, .55, .04), .09, .03), 13.));
  k = pick(k, vec2(block(m - vec3(0, .16, .11), vec3(.23, .26, .03), .06, .02), 2.)); k = pick(k, vec2(tri(m - vec3(.01, .16, .16), .2), 3.));
  k = pick(k, vec2(heart(m - vec3(-.14, -.27, .13), .16), 5.)); k = pick(k, vec2(cap(m, vec3(.04, -.27, .11), vec3(.18, -.27, .11), .028), 11.));
  vec3 b = hl - vec3(-.16, .18, .2); b.xy = rot(.12 + A.x * .35) * b.xy; b.xz = rot(-.2) * b.xz;
  k = pick(k, vec2(block(b, vec3(.5, .47, .08), .12, .05), 3.)); k = pick(k, vec2(block(b - vec3(0, .36, .02), vec3(.5, .14, .1), .1, .05), 5.));
  vec3 rg = b - vec3(0, .5, .02); rg.x = abs(rg.x) - .25; k = pick(k, vec2(cap(rg, vec3(0, -.06, 0), vec3(0, .07, 0), .045), 20.));
  vec2 id = clamp(floor((b.xy - vec2(0, -.12)) / vec2(.28, .25) + vec2(1.5, 1.)), vec2(0), vec2(2, 1)), at = (id - vec2(1., .5)) * vec2(.28, .25) + vec2(0, -.12);
  float on = id.x + id.y * 3.; k = pick(k, vec2(block(b - vec3(at, .1), vec3(.095, .085, .04), .04, .025), on == 4. ? 1. : on == 2. ? 5. : 2.));
#endif
  k.x *= .8 * min(s.y, 1.);
  return pick(r, k);
}
#endif

#if LAYER == 17
vec2 coins(vec3 p, float n){ float k = clamp(floor(p.y / .36), 0., n - 1.); return vec2(rod((p - vec3(.05 * sin(k * 2.4), (k + .5) * .36, 0)).xzy, .66, .16), mod(k, 2.) < .5 ? 1. : 10.); }
vec2 lamp(vec3 p, float side){
  vec2 r = vec2(cap(p, vec3(0), vec3(0, 3.1, 0), .08), 3.);
  vec3 q = p - vec3(0, 3.3, 0); q.xz = rot(side * .8) * q.xz; q.yz = rot(-.45) * q.yz;
  r = pick(r, vec2(block(q, vec3(.62, .5, .3), .2, .12), 2.)); return pick(r, vec2(block(q - vec3(0, 0, .3), vec3(.5, .38, .08), .16, .06), 10.));
}
#endif
#if LAYER == 18 || LAYER == 22
// The Alyzr wordmark as clay letters. Lengths follow the Outfit wordmark; the baseline is y = 0.
float ext(float d, float z){ vec2 v = vec2(d, abs(z) - .85) + .26; return min(max(v.x, v.y), 0.) + length(max(v, 0.)) - .26; }
float stroke(vec2 p, vec2 a, vec2 b, float hw){ float k = (b.x - a.x) / (b.y - a.y); return smax((abs(p.x - a.x - (p.y - a.y) * k) - hw) / sqrt(1. + k * k), abs(p.y - (a.y + b.y) * .5) - (b.y - a.y) * .5, .2); }
vec2 letter(vec3 p, int i){
  p.y -= 1.75; vec2 q = p.xy;
  if (i == 0) {
    float d = min(stroke(q, vec2(-9.84, 0), vec2(-7.54, 6.35), .635), stroke(q, vec2(-5.04, 0), vec2(-7.34, 6.35), .635));
    return vec2(ext(smin(d, box2(q - vec2(-7.44, 1.7), vec2(1.5, .52), .05), .12), p.z), 3.);
  }
  if (i == 1) return vec2(ext(box2(q - vec2(-3.51, 3.26), vec2(.6, 3.26), .12), p.z), 3.);
  if (i == 2) return vec2(ext(smin(stroke(q, vec2(-1.44, -1.8), vec2(1.22, 4.35), .655), stroke(q, vec2(-.42, .38), vec2(-2.08, 4.35), .655), .1), p.z), 3.);
  if (i == 3) {
    vec2 a = vec2(2.79, .88), b = vec2(5.48, 3.84), n = normalize(vec2(-(b.y - a.y), b.x - a.x));
    float side = dot(q - a, n);
    vec2 r = vec2(ext(length(q - a - (b - a) * clamp(dot(q - a, b - a) / dot(b - a, b - a), 0., 1.)) - .56, p.z), 3.);
    r = pick(r, vec2(ext(smax(box2(q - vec2(4.2, 4.13), vec2(2.2, .55), .54), .8 - side, .2), p.z), 1.));
    return pick(r, vec2(ext(smax(box2(q - vec2(4.09, .58), vec2(2.2, .55), .54), .8 + side, .2), p.z), 11.));
  }
  vec2 c = q - vec2(9.41, 2.23);
  float arc = smax(smax(abs(length(c) - 1.68) - .56, -c.y, .1), dot(c, normalize(vec2(.88, -.47))), .16);
  return vec2(ext(smin(box2(q - vec2(7.73, 2.17), vec2(.6, 2.17), .12), arc, .08), p.z), 3.);
}
float gCast = 0.; // 1 while working out shadows: the ground layer feels the letters without showing them
#endif

vec2 map(vec3 p){
  // Hand-made wobble: nothing is perfectly flat.
  float w = (noise(p * 1.1 + uSeed * .12) - .5) * .13 + (noise(p * 3.1 - uSeed) - .5) * .035;
  vec2 r = vec2(1e3, 0.);
#if LAYER == 0
  r = pick(r, vec2(block(p - vec3(-9.5, 1.6, -6.), vec3(5.2, 3.9, 1.2), 3., .9), 7.));
  r = pick(r, vec2(block(p - vec3(9.8, 1.3, -6.), vec3(4.6, 4.7, 1.2), 3., .9), 8.));
  r = pick(r, vec2(block(p - vec3(1.0, .4, -7.), vec3(6.5, 3.4, 1.2), 3., .9), 9.));
  r.x += (noise(p * .55 + 2.) - .5) * .5 + w;
#endif
#if LAYER == 1
  // The two logo blocks, sunk into the ground, overlapping in the middle.
  vec3 pa = p - vec3(0, uDrop.x, 0), pb = p - vec3(0, uDrop.z, 0);
  pa.y /= 1. - uDrop.y; pb.y /= 1. - uDrop.w;
  float a = block(pa - vec3(-3.4, .9, -.6), vec3(4.9, 3.15, 1.7), 2.1, .55);
  float b = block(pb - vec3(3.6, -.15, .1), vec3(5.1, 2.9, 1.7), 2.1, .55);
  // The overlap becomes a cream room, open at the front.
  vec2 lp = p.xy - vec2(0., 1.35);
  float room = max(leaf(lp, 1.62, 1.5), .55 - p.z);
  if (uDrop.x + uDrop.z < .01) { a = smax(a, -room, .22); b = smax(b, -room, .22); }
  float back = max(leaf(lp, 1.7, 1.55), abs(p.z - .4) - .22);
  r = pick(r, vec2(a + w, 1.)); r = pick(r, vec2(b + w, 2.)); if (uDrop.x + uDrop.z < .01) r = pick(r, vec2(back + w * .4, 3.));
  // Steps of clay along the outer slopes.
  r = pick(r, vec2(block(p - vec3(-10.2, .0, 1.9), vec3(2.7, 1.45, 1.), 1.1, .45) + w, 10.));
  r = pick(r, vec2(block(p - vec3(9.9, -.2, 2.3), vec3(2.3, 1.35, .9), 1.1, .45) + w, 11.));
  r = pick(r, tree(pa - vec3(-5.6, 3.92, -.5), 1.15, 2.));
  r = pick(r, tree(pa - vec3(-4.55, 3.9, -.2), .75, 10.));
  r = pick(r, tree(pb - vec3(5.6, 2.62, .2), 1.05, 1.));
  r = pick(r, tree(p - vec3(9.6, 1.1, 2.3), .8, 10.));
  r = pick(r, tree(p - vec3(-10.6, 1.4, 2.), .9, 11.));
  // Ground.
  r = pick(r, vec2(p.y + .02 + w * .8 - .12 * sin(p.x * .5 + 1.), 3.));
#endif
#if LAYER == 2
  float g = ball(p - vec3(-9., -2.6, 6.), vec3(8., 3.1, 2.4));
  r = pick(r, vec2(g + w, 12.));
  r = pick(r, vec2(ball(p - vec3(9.5, -2.7, 6.2), vec3(8.4, 3.0, 2.4)) + w, 12.));
  r = pick(r, vec2(smax(p.y + 1.35, 5.4 - p.z, .6) + w, 12.));
  r = pick(r, vec2(ball(p - vec3(-5.2, .12, 7.2), vec3(.42, .3, .36)) + w * .6, 2.));
  r = pick(r, vec2(ball(p - vec3(-4.55, -.12, 7.4), vec3(.24, .19, .22)) + w * .6, 10.));
  r = pick(r, vec2(ball(p - vec3(5.7, .02, 7.3), vec3(.36, .27, .32)) + w * .6, 1.));
  r = pick(r, tree(p - vec3(8.2, .1, 7.), .75, 2.));
  r = pick(r, tree(p - vec3(-8.8, .25, 7.), .7, 1.));
#endif
#if LAYER == 3
  r = mascot((p - vec3(0., .05, 2.6)) / 1.3, uWho, uPose, uPose2); r.x = r.x * 1.3 + w * .4;
#endif
#if LAYER == 10
  r = pick(r, stand(p, vec3(4.2, .4, 2.6), 1.3, 11.));
  vec3 q = p - vec3(-1.75, 0., -.1); q.xz = rot(-.28) * q.xz;
  vec2 g = mascot(q / 1.25, 0., uPose, uPose2); g.x *= 1.25; r = pick(r, g);
  r = pick(r, vec2(cap(p, vec3(-.45, 0, 1.05), vec3(-.55, 1.15, 1.05), .06), 3.)); r = pick(r, vec2(slab(p - vec3(-.45, .14, 1.05), vec3(.32, .07, .32), .3), 3.));
  r = pick(r, vec2(ball(p - vec3(-.6, 1.36, 1.05), vec3(.2, .27, .2)), 4.));
  vec3 c = p - vec3(2.0, 2.05, .2); c.xz = rot(.62) * c.xz; r = pick(r, movieCamera(c));
  r = pick(r, vec2(cap(p, vec3(2., 1.5, .2), vec3(1.2, .05, 1.1), .075), 3.)); r = pick(r, vec2(cap(p, vec3(2., 1.5, .2), vec3(3.0, .05, .7), .075), 3.)); r = pick(r, vec2(cap(p, vec3(2., 1.5, .2), vec3(2.1, .05, -1.), .075), 3.));
  if (fract(uT * 2.) < .5) r = pick(r, vec2(length(c - vec3(-.45, .28, .42)) - .1, 5.));
#endif
#if LAYER == 11
  r = pick(r, stand(p, vec3(4.1, .4, 2.4), 1.3, 10.));
  vec3 c = p - vec3(.85, 2.45, -.2); c.xz = rot(-.2) * c.xz; c.xy = rot(.05) * c.xy;
  r = pick(r, vec2(block(c, vec3(1.4, 2.4, .24), .5, .16), 2.));
  r = pick(r, vec2(block(c - vec3(0, 0, .2), vec3(1.18, 2.16, .12), .36, .08), 3.));
  float beat = 1. + .09 * sin(uT * 12.566);
  r = pick(r, vec2(tri(c - vec3(.06, .35, .42), 1.05 * beat), 1.));
  r = pick(r, vec2(cap(c, vec3(-.8, -1.55, .34), vec3(.8, -1.55, .34), .07), 11.)); r = pick(r, vec2(length(c - vec3(mix(-.8, .8, uT), -1.55, .4)) - .15, 2.));
#if FILM
  { vec2 g = mascot((p - vec3(-2.0, 0, .7)) / 1.35, 0., uPose, uPose2); g.x *= 1.35; r = pick(r, g); }
#else
  vec3 k = p - vec3(-2.25, 1.65, .8); k.xy = rot(-.32 - .05 * sin(uT * 12.566)) * k.xy; k.xz = rot(-.35) * k.xz;
  float cr = mix(.26, .92, clamp((k.x + .8) / 1.7, 0., 1.)), horn = max((length(k.yz) - cr) * .88, abs(k.x - .05) - .85) - .06;
  float bore = max((length(k.yz) - cr + .2) * .88, .35 - k.x); r = pick(r, vec2(smax(horn, -bore, .08), 1.)); r = pick(r, vec2(max(length(k.yz) - cr + .12, abs(k.x - .32) - .08) * .8, 5.));
  r = pick(r, vec2(ball(k - vec3(-.95, 0, 0), vec3(.3, .36, .36)), 3.)); r = pick(r, vec2(cap(k, vec3(-.45, -.2, 0), vec3(-.55, -1.05, 0), .13), 3.));
  r = pick(r, vec2(slab(p - vec3(-2.6, .42, .8), vec3(.75, .24, .7), .6), 3.));
#endif
  r = pick(r, vec2(heart(p - vec3(3.05, 2.9 + .22 * sin(uT * 6.2832), .7), .95), 5.)); r = pick(r, vec2(heart(p - vec3(-1.0, 4.15 + .18 * sin(uT * 6.2832 + 2.), .3), .6), 5.));
  r = pick(r, vec2(ball(p - vec3(2.9, .22, 1.2), vec3(.42, .3, .38)), 2.));
#endif
#if LAYER == 12
  r = pick(r, stand(p, vec3(4.2, .4, 2.5), 1.3, 3.));
  r = pick(r, vec2(slab(p - vec3(-.5, .16, .1), vec3(1.7, .12, 1.4), 1.2), 11.));
  vec2 g = mascot((p - vec3(-.5, .15, .1)) / 1.5, 0., uPose, uPose2); g.x *= 1.5; r = pick(r, g);
  vec3 c = p - vec3(2.65, .78, .9); c.xz = rot(-.3) * c.xz; r = pick(r, clapper(c, uVar));
  r = pick(r, vec2(ball(p - vec3(-3., .36, .7), vec3(.62, .45, .55)) , 1.)); r = pick(r, vec2(ball(p - vec3(-3.1, .3, -.9), vec3(.5, .38, .5)), 2.)); r = pick(r, vec2(ball(p - vec3(-2.35, .2, 1.45), vec3(.3, .24, .3)), 5.));
  r = pick(r, vec2(cap(p, vec3(-1.5, .13, 2.), vec3(-.1, .13, 2.15), .09), 10.)); r = pick(r, vec2(ball(p - vec3(.05, .14, 2.16), vec3(.28, .09, .16)), 10.));
#endif
#if LAYER == 13
  vec3 q = p - vec3(0, -1.7, 0);
  r = pick(r, vec2(length(q) - 3.05, 2.));
  float a = atan(q.x, q.y) + uT * 2.0944, st = 1.0472, id = floor(a / st + .5), l = length(q.xy);
  float b = a - id * st; vec3 tq = vec3(sin(b) * l, cos(b) * l, q.z);
  float odd = mod(id, 2.);
  r = pick(r, tree(tq - vec3(0, 2.72, -1.15), odd < .5 ? 1.15 : .85, odd < .5 ? 1. : 10.));
  float b2 = a + st * .5; float id2 = floor(b2 / st + .5); b2 -= id2 * st; vec3 sq = vec3(sin(b2) * l, cos(b2) * l, q.z);
  r = pick(r, vec2(ball(sq - vec3(0, 2.72, 1.3), vec3(.3, .22, .26)), mod(id2, 2.) < .5 ? 3. : 11.));
  vec2 g = mascot((p - vec3(0, 1.26, .35)) / 1.15, 0., uPose, uPose2); g.x *= 1.15; r = pick(r, g);
  vec3 c = p - vec3(-3.7, 2.2 + .1 * sin(uT * 6.2832), 0.); r = pick(r, vec2(smin(ball(c, vec3(.95, .34, .4)), ball(c - vec3(.1, .28, 0), vec3(.5, .42, .4)), .25), 13.));
  c = p - vec3(3.7, 3.1 - .1 * sin(uT * 6.2832), -.4); r = pick(r, vec2(smin(ball(c, vec3(.8, .3, .4)), ball(c - vec3(-.1, .24, 0), vec3(.42, .36, .4)), .25), 13.));
#endif
#if LAYER == 14
  r = pick(r, stand(p, vec3(4.2, .4, 2.3), 1.2, 11.));
  vec3 c = p - vec3(.95, 2.15, -.35); c.xz = rot(-.16) * c.xz; r = pick(r, calendar(c, uT));
  vec2 g = mascot((p - vec3(-2.65, 0, .75)) / 1.2, 0., uPose, uPose2); g.x *= 1.2; r = pick(r, g);
  r = pick(r, vec2(heart(p - vec3(3.5, 1.0 + .16 * sin(uT * 6.2832), 1.1), .7), 5.));
#endif
#if LAYER == 15
  float v = float(VAR);
  r = pick(r, stand(p, vec3(3.1, .4, 2.1), 1.5, v < .5 ? 10. : v < 1.5 ? 3. : 11.));
  vec2 g = mascot((p - vec3(v < .5 ? -.95 : v < 1.5 ? -1.1 : -1.0, 0, .5)) / 1.3, 0., uPose, uPose2); g.x *= 1.3; r = pick(r, g);
#if VAR == 0
  {   // a letter with the brief
    vec3 c = p - vec3(1.45, 1.35 + .08 * sin(uT * 6.2832), .3); c.xz = rot(-.25) * c.xz; c.xy = rot(-.1) * c.xy;
    r = pick(r, vec2(block(c, vec3(1.15, .8, .13), .22, .1), 3.));
    vec2 e = vec2(abs(c.x), c.y); float fl = abs(dot(e - vec2(0, -.12), normalize(vec2(.62, -1.))));
    r = pick(r, vec2(length(vec2(max(fl, e.x - 1.02), c.z - .13)) - .05, 1.)); r = pick(r, vec2(heart(c - vec3(0, -.1, .2), .42), 5.));
  }
#elif VAR == 1
  {   // the clapper and paint pots
    vec3 c = p - vec3(1.5, .85, .2); c.xz = rot(-.3) * c.xz; r = pick(r, clapper(c, .12 + .38 * step(.5, uT)));
    r = pick(r, vec2(ball(p - vec3(.6, .22, 1.4), vec3(.34, .26, .32)), 1.)); r = pick(r, vec2(ball(p - vec3(1.35, .18, 1.6), vec3(.26, .2, .26)), 5.));
  }
#elif VAR == 3
  {   // two friends talking
    g = mascot((p - vec3(1.35, 0, .4)) / 1.15, 1., uPose.yxzw * vec4(.4, -1., 1., 1.), uPose2.yxzw * vec4(1., 1., 1., -1.)); g.x *= 1.15; r = pick(r, g);
    float a = step(uT, .45), b = step(.45, uT);
    vec3 c = p - vec3(-1.9, 3.95 + .1 * a, .2); r = pick(r, vec2(smin(block(c, vec3(.95, .55, .16) * (1. + .1 * a), .4, .12), cap(c, vec3(.4, -.4, 0), vec3(.7, -.9, 0), .12), .15), 2.));
    c.x = abs(c.x + .0) ; r = pick(r, vec2(min(length(c - vec3(0, 0, .22)), length(c - vec3(.42, 0, .22))) - .13, 3.));
    c = p - vec3(1.95, 3.6 + .1 * b, .2); r = pick(r, vec2(smin(block(c, vec3(.8, .55, .16) * (1. + .1 * b), .4, .12), cap(c, vec3(-.35, -.4, 0), vec3(-.6, -.85, 0), .12), .15), 3.)); r = pick(r, vec2(heart(c - vec3(0, .04, .22), .45), 5.));
  }
#elif VAR == 4
  {   // a close look at a video
    vec3 c = p - vec3(1.45, 1.35, -.2); c.xz = rot(-.2) * c.xz; r = pick(r, vec2(block(c, vec3(1.25, 1.0, .16), .3, .12), 2.)); r = pick(r, vec2(tri(c - vec3(.05, .05, .24), .8), 3.));
    c = p - vec3(1.1 + .5 * sin(uT * 6.2832), 1.55 + .22 * cos(uT * 6.2832), 1.); r = pick(r, vec2(length(vec2(length(c.xy) - .72, c.z)) - .13, 1.)); r = pick(r, vec2(cap(c, vec3(-.6, -.6, 0), vec3(-1.15, -1.1, .1), .14), 5.));
  }
#else
  {   // approved: a big tick on a plinth
    r = pick(r, vec2(slab(p - vec3(1.4, .5, .1), vec3(.85, .3, .75), .7), 3.));
    vec3 c = p - vec3(1.4, 1.75 + .08 * sin(uT * 6.2832), .1); c.xz = rot(-.25) * c.xz;
    r = pick(r, vec2(rod(c, 1.0, .18), 1.)); r = pick(r, vec2(min(cap(c, vec3(-.42, .02, .22), vec3(-.1, -.32, .22), .12), cap(c, vec3(-.1, -.32, .22), vec3(.46, .36, .22), .12)), 3.));
  }
#endif
#endif
#if LAYER == 16
#if VAR == 0
  {
    r = pick(r, vec2(block(p - vec3(0, .2, 0), vec3(1.75, 1.0, 1.3), .7, .34), 1.));
    vec2 g = mascot((p - vec3(0, 1.17, .3)) / 1.15, 2., uPose, uPose2); g.x *= 1.15; r = pick(r, g);
  }
#elif VAR == 1
  {
    r = pick(r, vec2(block(p - vec3(-.95, .75, -.4), vec3(1.75, 1.6, 1.1), .8, .36), 1.)); r = pick(r, vec2(block(p - vec3(1.05, .1, .3), vec3(1.75, 1.25, 1.1), .75, .36), 3.));
    vec2 g = mascot((p - vec3(1.0, 1.32, .5)) / 1.1, 0., uPose, uPose2); g.x *= 1.1; r = pick(r, g);
    vec3 c = p - vec3(-1.15, 3.25 + .1 * sin(uT * 6.2832), -.2); c.xz = rot(-.2) * c.xz; r = pick(r, vec2(block(c, vec3(.72, .56, .14), .24, .1), 3.)); r = pick(r, vec2(tri(c - vec3(.04, 0, .2), .6), 2.));
  }
#else
  {
    r = pick(r, vec2(slab(p - vec3(0, .0, 0), vec3(3.0, .4, 1.9), 1.4), 3.));
    r = pick(r, vec2(slab(p - vec3(.1, .45, -.3), vec3(1.15, .25, 1.), .9), 11.));
    r = pick(r, rocket((p - vec3(.1, 2.75 + .14 * sin(uT * 6.2832), -.3)) / 1.12) * vec2(1.12, 1.));
    vec2 g = mascot((p - vec3(-1.85, 0, .7)) / .95, 1., uPose, uPose2); g.x *= .95; r = pick(r, g);
    g = mascot((p - vec3(1.95, 0, .7)) / .95, 3., uPose, uPose2.yxzw); g.x *= .95; r = pick(r, g);
    r = pick(r, vec2(smin(ball(p - vec3(-.7, .62, .35), vec3(.55, .35, .4)), ball(p - vec3(.85, .6, .35), vec3(.6, .36, .4)), .3), 13.));
  }
#endif
#endif
#if LAYER == 17
  float s1 = sin(uT * 6.2832);
#if VAR < 7
  r = pick(r, stand(p, vec3(4.2, .4, 2.4), 1.3, VAR == 1 || VAR == 4 ? 10. : VAR == 3 || VAR == 5 || VAR == 2 ? 11. : 3.));
#endif
#if VAR == 0
  r = pick(r, rocket((p - vec3(1.35, 3.1 + .3 * s1, -.3)) / 1.3) * vec2(1.3, 1.));
  r = pick(r, vec2(slab(p - vec3(1.35, .4, -.3), vec3(1.5, .2, 1.1), 1.), 1.));
  r = pick(r, vec2(smin(smin(ball(p - vec3(.35, .75, .3), vec3(.75, .5, .5)), ball(p - vec3(2.4, .75, .2), vec3(.8, .52, .5)), .3), ball(p - vec3(1.4, .55, .8), vec3(.6, .38, .4)), .3), 13.));
  vec2 g = mascot((p - vec3(-2.1, 0, .5)) / 1.3, 0., uPose, uPose2); g.x *= 1.3; r = pick(r, g);
#elif VAR == 1
  for (int i = 0; i < 3; i++) { float k = float(i); r = pick(r, coins(p - vec3(.35 + 1.45 * k, 0, -.1 + .1 * k), 2. + 2.5 * k - .5 * step(1.5, k) * 0. + step(.5, fract(uT + k * .34)))); }
  { vec3 c = p - vec3(-.2, 4.5 + .35 * s1, .2); c.xz = rot(uT * 6.2832) * c.xz; r = pick(r, vec2(rod(c, .62, .14), 1.)); c.z = abs(c.z); r = pick(r, vec2(heart(c - vec3(0, 0, .16), .45), 3.)); }
  for (int i = 0; i < 8; i++) { float k = float(i); vec3 c = p - vec3(-3.9 + 1.05 * k, 5.4 - 4.4 * fract(uT + hash(vec2(k, 3.))), -.9 + 1.2 * hash(vec2(k, 8.))); c.xy = rot(uT * 6.2832 + k) * c.xy; r = pick(r, vec2(block(c, vec3(.16, .1, .07), .05, .03), mod(k, 3.) < .5 ? 5. : mod(k, 3.) < 1.5 ? 2. : 3.)); }
  vec2 g = mascot((p - vec3(-2.0, 0, .5)) / 1.35, 0., uPose, uPose2); g.x *= 1.35; r = pick(r, g);
#elif VAR == 2
  r = pick(r, vec2(slab(p - vec3(.75, .42, 0), vec3(1.65, .22, 1.5), 1.45), 3.));
  { vec3 c = p - vec3(.75, .42, 0); c.xz = rot(uT * 6.2832) * c.xz;
    r = pick(r, vec2(smin(rod((c - vec3(0, 1.25, 0)).xzy, .88, 1.2), rod((c - vec3(0, 2.7, 0)).xzy, .36, .5), .35), 1.)); r = pick(r, vec2(rod((c - vec3(0, 3.25, 0)).xzy, .46, .3), 2.));
    r = pick(r, vec2(max(rod((c - vec3(0, 1.2, 0)).xzy, .95, .62), .1 - c.z), 3.)); r = pick(r, vec2(heart(c - vec3(0, 1.22, .92), .6), 5.)); }
  r = pick(r, lamp(p - vec3(3.35, 0, -.6), 1.)); r = pick(r, lamp(p - vec3(-1.35, 0, -1.4), -1.));
  vec2 g = mascot((p - vec3(-2.55, 0, .8)) / 1.1, 0., uPose, uPose2); g.x *= 1.1; r = pick(r, g);
#elif VAR == 3
  { vec3 c = p - vec3(-.35, 2.75, -1.); r = pick(r, vec2(length(vec2(length(c.xy) - 2.15, c.z)) - .2, 13.)); r = pick(r, vec2(cap(p, vec3(-.35, .6, -1.), vec3(-.35, 0, -1.), .1), 3.)); }
  vec2 g = mascot((p - vec3(-.45, 0, .3)) / 1.5, 0., uPose, uPose2); g.x *= 1.5; r = pick(r, g);
  { vec3 c = p - vec3(2.55, 2.75 + .1 * s1, .9); r = pick(r, vec2(cap(p, vec3(1.15, 1.7, .6), vec3(2.45, 2.1, .9), .09), 3.)); c.xz = rot(.45) * c.xz; c.xy = rot(-.1) * c.xy;
    r = pick(r, vec2(block(c, vec3(.62, 1.1, .14), .24, .1), 2.)); r = pick(r, vec2(block(c - vec3(0, 0, .12), vec3(.5, .94, .06), .16, .05), 3.)); r = pick(r, vec2(tri(c - vec3(.03, .05, .2), .42), 1.)); }
  r = pick(r, vec2(heart(p - vec3(-3.2, 3.0 + .25 * s1, .5), .8), 5.)); r = pick(r, vec2(heart(p - vec3(3.4, 4.6 - .2 * s1, .3), .5), 5.));
#elif VAR == 4
  { vec3 c = p - vec3(-.4, 1.35, .3); c.y += .1 * sin(c.x * 1.1 + 1.); r = pick(r, vec2(block(c, vec3(3.5, 1.15, .1), .14, .08), 4.));
    float in1 = abs(c.x) - 3.3, x = c.x + uT * 3.8, hx = mod(x, .475) - .2375, id = floor(x / 1.9), fx = mod(x, 1.9) - .95;
    r = pick(r, vec2(max(block(vec3(hx, abs(c.y) - .93, c.z - .1), vec3(.12, .1, .06), .04, .03), in1), 3.));
    r = pick(r, vec2(smax(block(vec3(fx, c.y, c.z - .1), vec3(.82, .68, .08), .14, .06), in1, .1), mod(id, 2.) < .5 ? 1. : 2.));
    r = pick(r, vec2(max(tri(vec3(fx - .03, c.y, c.z - .22), .5), in1), 3.)); }
  vec2 g = mascot((p - vec3(-1.7, 1.4, -.85)) / 1.4, 0., uPose, uPose2); g.x *= 1.4; r = pick(r, g);
  { vec3 c = p - vec3(2.35, 1.9, 1.0); c.xy = rot(-.35) * c.xy; float o = .14 + .2 * (.5 + .5 * cos(uT * 12.566));
    for (int i = 0; i < 2; i++) { float sd = i == 0 ? 1. : -1.; vec3 q = c; q.y *= sd; q.xy = rot(o) * q.xy; q.z -= .1 * sd;
      r = pick(r, vec2(cap(q * vec3(1., 1., 1.6), vec3(.1, 0, 0), vec3(-1.9, .02, 0), .17) * .75, 13.)); vec3 h = q - vec3(1.35, -.12, 0);
      r = pick(r, vec2(cap(q, vec3(0), vec3(.85, 0, 0), .15), 5.)); r = pick(r, vec2(length(vec2(length(h.xy) - .48, h.z)) - .15, 5.)); }
    r = pick(r, vec2(length(c - vec3(0, 0, .22)) - .17, 1.)); }
#elif VAR == 5
  { vec3 c = p - vec3(1.25, 2.35, -.5); c.xz = rot(-.12) * c.xz; r = pick(r, vec2(block(c, vec3(2.35, 1.6, .16), .34, .1), 1.)); r = pick(r, vec2(block(c - vec3(0, 0, .14), vec3(2.1, 1.36, .08), .24, .06), 3.));
    if (uT > .1) r = pick(r, vec2(ball(c - vec3(-1.35, .0, .3), vec3(.42, .42, .16)), 5.));
    if (uT > .3) { r = pick(r, vec2(cap(c, vec3(-.65, 0, .26), vec3(.25, 0, .26), .09), 4.)); vec3 a = c - vec3(.28, 0, .26); a.y = abs(a.y); r = pick(r, vec2(cap(a, vec3(0), vec3(-.28, .28, 0), .09), 4.)); }
    if (uT > .55) r = pick(r, vec2(tri(c - vec3(1.2, 0, .3), uT > .7 ? 1.05 : .8), 2.));
    vec3 l = p - vec3(1.25, 0, -.7); l.x = abs(l.x); r = pick(r, vec2(cap(l, vec3(1.5, 1., 0), vec3(1.8, 0, .1), .1), 3.)); }
  { float on = uT > .55 ? 1.15 : 1.; vec3 c = (p - vec3(-2.35, 4.75, .4)) / on; r = pick(r, vec2(smin(length(c) - .56, cap(c, vec3(0, -.4, 0), vec3(0, -.62, 0), .26), .2) * on, uT > .55 ? 1. : 9.)); r = pick(r, vec2(rod((c - vec3(0, -.88, 0)).xzy, .27, .16) * on, 2.)); }
  vec2 g = mascot((p - vec3(-2.4, 0, .7)) / 1.25, 0., uPose, uPose2); g.x *= 1.25; r = pick(r, g);
#elif VAR == 6
  for (int i = 0; i < 5; i++) { float k = float(i), a = (k / 5. + uT) * 6.2832; vec3 c = p - vec3(2.9 * cos(a), 3.0 + 1.75 * sin(a), -.5 + .5 * sin(a)); c.xy = rot(a) * c.xy;
    if (i == 0) r = pick(r, vec2(block(c, vec3(.5, .5, .42), .16, .14), 2.)); else if (i == 1) r = pick(r, vec2(length(c) - .5, 5.)); else if (i == 2) r = pick(r, vec2(tri(c, 1.05), 3.)); else if (i == 3) r = pick(r, vec2(length(vec2(length(c.xy) - .42, c.z)) - .17, 10.)); else r = pick(r, vec2(smin(cap(c, vec3(-.42, 0, 0), vec3(.42, 0, 0), .17), cap(c, vec3(0, -.42, 0), vec3(0, .42, 0), .17), .08), 1.)); }
  vec2 g = mascot((p - vec3(0, 0, .5)) / 1.5, 0., uPose, uPose2); g.x *= 1.5; r = pick(r, g);
#else
  {   // The studio line: briefs go in on the left, videos come out on the right. One loop moves it by one item.
    const float GAP = 4.8; float x = p.x - uT * GAP;
    r = pick(r, vec2(block((p - vec3(0, .62, .9)).zyx, vec3(1.15, .42, 16.), .38, .12), fract(x / .8) < .5 ? 11. : 2.));
    vec3 l = p - vec3(0, 0, .9); l.x = mod(p.x + 2., 4.) - 2.; l.z = abs(l.z) - .75; r = pick(r, vec2(cap(l, vec3(0, .3, 0), vec3(0, -.7, 0), .2), 3.));
    float m = block(p - vec3(0, 2.35, .7), vec3(2.6, 3.15, 2.), 1.15, .4), hole = block(p - vec3(0, 1.95, .8), vec3(6., 1.05, 1.2), .5, .1);
    r = pick(r, vec2(smax(m, -hole, .2), 1.));
    vec3 s = p - vec3(0, 1.95, .8); s.x = abs(s.x) - 2.55; r = pick(r, vec2(smax(block(s.zyx, vec3(1.5, 1.35, .16), .62, .1), -block(s.zyx, vec3(1.17, 1.02, 1.), .45, .1), .1), 3.));
    vec3 d = p - vec3(0, 3.4, 2.72); d.xy = rot(-uT * 6.2832 / 3.) * d.xy; r = pick(r, vec2(rod(p - vec3(0, 3.4, 2.7), 1.05, .14), 3.)); r = pick(r, vec2(tri(d - vec3(.05, 0, .2), 1.05), 2.));
    r = pick(r, vec2(min(length(p - vec3(-1.75, 1.2, 2.7)), length(p - vec3(1.75, 1.2, 2.7))) - .2, 5.));
    r = pick(r, vec2(cap(p, vec3(-1.25, 5.2, .5), vec3(-1.25, 6.05, .5), .36), 2.));
    for (int i = 0; i < 2; i++) { float k = fract(uT + float(i) * .5); r = pick(r, vec2(length(p - vec3(-1.25 - .7 * k, 6.35 + .9 * k, .5)) - .42 * sin(k * 3.1416), 13.)); }
    float id = floor(x / GAP + .5), at = (id + uT) * GAP; vec3 q = vec3(p.x - at, p.y - 1.8, p.z - .9);
    if (at < 0.) { r = pick(r, vec2(block(q, vec3(1.05, .72, .14), .2, .1), 3.)); vec2 e = vec2(abs(q.x), q.y); float fl = abs(dot(e - vec2(0, -.12), normalize(vec2(.62, -1.)))); r = pick(r, vec2(length(vec2(max(fl, e.x - .92), q.z - .14)) - .05, 1.)); r = pick(r, vec2(heart(q - vec3(0, -.08, .2), .4), 5.)); }
    else { r = pick(r, vec2(block(q, vec3(1.1, .76, .18), .26, .12), 2.)); r = pick(r, vec2(tri(q - vec3(.05, 0, .26), .72), 3.)); }
  }
#endif
#endif
#if LAYER == 18
#if VAR < 5
  r = letter(p, VAR);
#else
  r = pick(r, vec2(p.y + .02 + w * .8 - .1 * sin(p.x * .5 + 1.), 14.));
  r = pick(r, vec2(block(p - vec3(-6.6, .1, -.1), vec3(5., 1.65, 1.9), .8, .45) + w, 1.)); r = pick(r, vec2(block(p - vec3(6., .1, -.1), vec3(5.5, 1.65, 1.9), .8, .45) + w, 2.));
  r = pick(r, vec2(block(p - vec3(-9., 1.2, -7.), vec3(5.5, 3.4, 1.2), 2.6, .9) + w, 14.)); r = pick(r, vec2(block(p - vec3(8., .9, -7.), vec3(6., 2.9, 1.2), 2.4, .9) + w, 14.));
  r = pick(r, vec2(length(p - vec3(6.1, 8.75, -6.)) - 1.15 + (noise(p * 1.4) - .5) * .12, 10.));
  r = pick(r, tree(p - vec3(-11.2, 0., 2.6), 1.25, 1.)); r = pick(r, tree(p - vec3(-.3, 0., 3.4), .7, 10.)); r = pick(r, tree(p - vec3(11.3, 0., 2.8), 1.05, 11.));
  for (int i = 0; i < 9; i++) { float k = float(i); vec3 sp = vec3(-11.2 + k * 2.75 + hash(vec2(k, 2.)), 8.2 + 1.7 * hash(vec2(k, 5.)), -6.); r = pick(r, vec2(length(p - sp) - .06 - .07 * hash(vec2(k, 9.)), 13.)); }
  if (gCast > .5) for (int i = 0; i < 5; i++) r = pick(r, letter(p, i));
#endif
#endif
#if LAYER == 19
  r = pick(r, vec2(p.y + .02 + w * .8 - .14 * sin(p.x * .45 + 2.), 11.));
  r = pick(r, vec2(block(p - vec3(-9.2, .4, -2.6), vec3(4.6, 3.1, 1.6), 2., .6) + w, 2.)); r = pick(r, vec2(block(p - vec3(9.8, .2, -2.2), vec3(4.2, 2.5, 1.6), 1.8, .6) + w, 2.));
  r = pick(r, vec2(block(p - vec3(3.6, -.4, -4.5), vec3(4.2, 2.2, 1.2), 1.6, .6) + w, 11.));
  r = pick(r, vec2(length(p - vec3(9., 6.1, -5.)) - 1.35 + (noise(p * 1.4) - .5) * .14, 10.));
  r = pick(r, vec2(slab(p - vec3(0, .2, 2.6), vec3(8.2, .16, 1.5), 1.4) + w * .3, 3.));
  r = pick(r, tree(p - vec3(-7.9, 3.4, -2.4), 1.2, 1.)); r = pick(r, tree(p - vec3(-10.2, 3.4, -2.2), .8, 3.)); r = pick(r, tree(p - vec3(9.4, 2.6, -2.), 1.15, 1.)); r = pick(r, tree(p - vec3(-10.4, 0., 2.6), 1.1, 1.)); r = pick(r, tree(p - vec3(10.6, 0., 2.4), 1.2, 10.));
  for (int i = 0; i < 7; i++) { float k = float(i); vec3 sp = vec3(-10.6 + k * 3.1 + 1.1 * hash(vec2(k, 2.)), 5.9 + 1.4 * hash(vec2(k, 5.)), -5.); if (i != 5 && abs(sp.x) > 5.5) r = pick(r, vec2(length(p - sp) - .1 - .07 * hash(vec2(k, 9.)), 13.)); }
  for (int i = 0; i < 3; i++) { float k = float(i); vec3 mp = p - vec3(i == 0 ? -4.2 : i == 1 ? 4.6 : 5.5, 0., i == 1 ? .2 : .7), sc = vec3(1.); float z = i == 1 ? 1.2 : .75; mp /= z;
    r = pick(r, vec2(cap(mp, vec3(0), vec3(0, .6, 0), .17) * z, 3.)); r = pick(r, vec2(smax(ball(mp - vec3(0, .68, 0), vec3(.58, .46, .58)), .62 - mp.y, .1) * z, i == 1 ? 5. : 1.)); }
#endif
#if LAYER == 20
#if VAR == 0
  r = pick(r, vec2(p.z + 11., 16.));
  { vec3 c = p - vec3(-5.6, 3.6, -10.9); float d = min(box2(c.xy, vec2(1.9, 2.), .2), length(c.xy - vec2(0, 2.)) - 1.9);
    r = pick(r, vec2(max(d - .34, abs(c.z) - .3), 3.)); r = pick(r, vec2(max(d, abs(c.z - .1) - .3), 17.));
    r = pick(r, vec2(min(block(c - vec3(0, .8, .35), vec3(.1, 3.1, .12), .05, .04), block(c - vec3(0, .9, .35), vec3(1.9, .1, .12), .05, .04)), 3.)); r = pick(r, vec2(block(c - vec3(0, -2.3, .5), vec3(2.5, .2, .7), .1, .08), 19.)); }
  for (int i = 0; i < 2; i++) { float y = i == 0 ? 1.3 : 4.3; vec3 c = p - vec3(4.6, y, -10.2); r = pick(r, vec2(block(c, vec3(4.4, .15, .8), .1, .08), 19.));
    float id = clamp(floor(c.x / 1.25 + .5), -3., 3.); vec3 q = c - vec3(id * 1.25, .75, .1); float k = mod(id + float(i) * 2. + 6., 4.);
    r = pick(r, vec2(k < .5 ? block(q, vec3(.42, .6, .4), .2, .12) : k < 1.5 ? length(q + vec3(0, .1, 0)) - .5 : k < 2.5 ? rod((q + vec3(0, .1, 0)).xzy, .4, .5) : block(q, vec3(.5, .55, .3), .1, .08), k < .5 ? 1. : k < 1.5 ? 2. : k < 2.5 ? 3. : 5.)); }
  for (int i = 0; i < 2; i++) { vec3 c = p - vec3(i == 0 ? -1.4 : 8.6, 7.4, -8.); r = pick(r, vec2(cap(c, vec3(0), vec3(0, 5., 0), .05), 19.)); r = pick(r, vec2(smax(ball(c, vec3(1., .8, 1.)), -c.y, .1), 1.)); r = pick(r, vec2(length(c + vec3(0, .1, 0)) - .42, 17.)); }
#elif VAR == 1
  for (int i = 0; i < 7; i++) { float k = float(i), h = 1.9 + 1.7 * hash(vec2(k, 4.)); vec3 c = p - vec3(-10.8 + k * 3.6, h - 1., -9. - 1.6 * hash(vec2(k, 1.)));
    r = pick(r, vec2(block(c, vec3(1.4, h, 1.2), .25, .15), mod(k, 3.) < .5 ? 3. : mod(k, 3.) < 1.5 ? 16. : 9.));
    vec3 t = c - vec3(0, h, 0); r = pick(r, vec2(max(max(abs(t.x) * .72 + t.y * .7 - 1.25, abs(t.z) - 1.5), -t.y) * .9 - .1, mod(k, 2.) < .5 ? 2. : 1.));
    vec3 q = c - vec3(0, h * .35, 1.2); q.x = abs(q.x) - .6; r = pick(r, vec2(block(q, vec3(.32, .45, .1), .12, .05), 17.)); }
  r = pick(r, vec2(block(p - vec3(-6., 0., -17.), vec3(9., 6.5, 1.5), 4., .9), 8.)); r = pick(r, vec2(block(p - vec3(9., 0., -17.), vec3(8., 5., 1.5), 4., .9), 7.));
  r = pick(r, tree(p - vec3(-9., -1., -6.5), 2.3, 18.)); r = pick(r, tree(p - vec3(9.4, -1., -6.5), 2.6, 18.)); r = pick(r, tree(p - vec3(3.6, -1., -7.), 1.7, 18.));
#elif VAR == 2
  r = pick(r, vec2(p.z + 11., 2.));
  r = pick(r, vec2(rod(p - vec3(0, 3.6, -10.8), 5.2, .25), 11.));
  for (int i = 0; i < 2; i++) { float s = i == 0 ? -1. : 1.; vec3 c = p - vec3(8.2 * s, 5.4, -8.); r = pick(r, vec2(cap(c, vec3(0), vec3(0, -8., 0), .14), 4.)); c.xz = rot(-.5 * s) * c.xz; r = pick(r, vec2(block(c, vec3(1.7, 1.9, .5), .3, .2), 4.)); r = pick(r, vec2(block(c - vec3(0, 0, .45), vec3(1.45, 1.65, .15), .2, .1), 17.)); }
#else
  r = pick(r, vec2(p.z + 11., 9.));
  { vec3 c = p - vec3(1.2, .3, -8.6); r = pick(r, vec2(block(c, vec3(5.6, 1.3, 1.5), .6, .4), 2.)); r = pick(r, vec2(block(c - vec3(0, 1.9, -1.), vec3(5.4, 1.9, .7), .9, .4), 2.)); c.x = abs(c.x) - 5.6; r = pick(r, vec2(block(c - vec3(0, .7, .2), vec3(.8, 1.5, 1.6), .7, .4), 2.));
    r = pick(r, vec2(block(p - vec3(-1.6, 2.3, -7.6), vec3(1.1, 1., .4), .4, .3), 1.)); r = pick(r, vec2(block(p - vec3(4.6, 2.2, -7.6), vec3(1., 1., .4), .4, .3), 3.)); }
  for (int i = 0; i < 3; i++) { float k = float(i); vec3 c = p - vec3(-2. + 3.7 * k, 7.1 + .4 * mod(k, 2.), -10.8); r = pick(r, vec2(block(c, vec3(1.35, 1.6, .16), .1, .06), 19.)); r = pick(r, vec2(block(c - vec3(0, 0, .15), vec3(1.15, 1.4, .08), .06, .03), 3.)); r = pick(r, vec2(i == 0 ? length(c - vec3(0, 0, .1)) - .7 : i == 1 ? heart(c - vec3(0, 0, .3), 1.3) : tri(c - vec3(0, 0, .3), 1.3), i == 0 ? 1. : i == 1 ? 5. : 2.)); }
  { vec3 c = p - vec3(-7.6, 0., -8.6); r = pick(r, vec2(cap(c, vec3(0, -2., 0), vec3(0, 5.6, 0), .1), 19.)); r = pick(r, vec2(rod((c - vec3(0, 6.2, 0)).xzy, 1.3, .9), 17.)); r = pick(r, tree(p - vec3(-5., -1.4, -8.4), 2.2, 18.)); }
#endif
#endif
#if LAYER == 21
  r = pick(r, stand(p, vec3(4.2, .4, 2.4), 1.3, 3.));
#if VAR == 0
  { vec3 c = p - vec3(0, 2.15, -.7); float set = block(c, vec3(2.75, 1.85, 1.2), .5, .3); r = pick(r, vec2(set, 19.));
    vec3 s = c - vec3(-.5, 0, 1.15); r = pick(r, vec2(block(s, vec3(2., 1.55, .16), .42, .12), 3.)); r = pick(r, vec2(block(s - vec3(0, 0, .1), vec3(1.72, 1.27, .12), .55, .08), 17.));
    vec3 k = c - vec3(2.1, .85, 1.2); k.y = abs(k.y + .4) - .4; r = pick(r, vec2(rod(k, .26, .16), 3.)); vec3 v = c - vec3(2.1, -.85, 1.22); v.y = mod(v.y + .12, .24) - .12; r = pick(r, vec2(max(block(v, vec3(.32, .05, .06), .04, .03), abs(c.y + .85) - .5), 4.));
    vec3 a = c - vec3(0, 1.8, -.1); r = pick(r, vec2(ball(a, vec3(.5, .24, .4)), 4.)); a.x = abs(a.x); r = pick(r, vec2(cap(a, vec3(.1, .1, 0), vec3(1.25, 1.75, 0), .045), 6.)); r = pick(r, vec2(length(a - vec3(1.25, 1.75, 0)) - .11, 1.));
    vec3 l = p - vec3(0, .2, -.7); l.x = abs(l.x) - 1.9; r = pick(r, vec2(cap(l, vec3(0, .2, .5), vec3(.2, -.2, .6), .13), 19.)); }
  { vec2 g = mascot((p - vec3(-.55, .85, .95)) / 1.2, uWho, uPose, uPose2); g.x *= 1.2; g.x = smax(g.x, .55 - p.z, .05); r = pick(r, g); }
#elif VAR == 1
  { vec3 c = p - vec3(1.35, .95, .5); float cup = smax(rod(c.xzy, .95, .85), -rod((c - vec3(0, .35, 0)).xzy, .8, .8), .08); r = pick(r, vec2(cup, 3.)); r = pick(r, vec2(rod((c - vec3(0, .5, 0)).xzy, .8, .06), 19.));
    r = pick(r, vec2(length(vec2(length(c.xy - vec2(1.05, 0.)) - .42, c.z)) - .13, 3.)); r = pick(r, vec2(heart(c - vec3(-.1, 0, .92), .75), 5.)); r = pick(r, vec2(slab(p - vec3(1.35, .14, .5), vec3(1.5, .07, 1.5), 1.45), 11.)); 
    vec3 q = p - vec3(2.9, .3, 1.9); r = pick(r, vec2(length(vec2(length(q.xz) - .42, q.y)) - .24, 10.)); r = pick(r, vec2(length(vec2(length(q.xz) - .42, q.y - .06)) - .225, 5.));
    vec2 g = mascot((p - vec3(-1.05, 0, .5)) / 1.35, uWho, uPose, uPose2); g.x *= 1.35; r = pick(r, g); }
#elif VAR == 2
  { vec2 g = mascot((p - vec3(-1.3, 0, .3)) / 1.4, uWho, uPose, uPose2); g.x *= 1.4; r = pick(r, g);
    vec3 c = p - vec3(1.7, .12 + uVar * 5., 1.0); c.xz = rot(-.3 + uVar * 1.5) * c.xz; c.yz = rot(mix(-1.1, .35, min(uVar * 2., 1.))) * c.yz; c.y -= .55;
    r = pick(r, vec2(block(c, vec3(1.1, .76, .1), .16, .08), 3.)); vec2 e = vec2(abs(c.x), c.y); float fl = abs(dot(e - vec2(0, -.12), normalize(vec2(.62, -1.)))); r = pick(r, vec2(length(vec2(max(fl, e.x - .98), c.z - .1)) - .05, 1.)); r = pick(r, vec2(heart(c - vec3(0, -.1, .16), .4), 5.));
    c = p - vec3(-3.7, .6, .2); r = pick(r, vec2(smax(rod(c.xzy, .55, .55), -rod((c - vec3(0, .3, 0)).xzy, .43, .5), .06), 2.)); for (int i = 0; i < 3; i++) { float k = float(i) - 1.; r = pick(r, vec2(cap(c, vec3(k * .12, 0, 0), vec3(k * .5, 1.35 + .2 * k, .1 * k), .07), i == 0 ? 1. : i == 1 ? 5. : 11.)); }
    c = p - vec3(3.6, 0, -1.3); r = pick(r, vec2(slab(c - vec3(0, .2, 0), vec3(.8, .1, .8), .7), 2.)); r = pick(r, vec2(cap(c, vec3(0, .2, 0), vec3(.35, 2.2, 0), .09), 3.)); r = pick(r, vec2(cap(c, vec3(.35, 2.2, 0), vec3(-.7, 3.5, .2), .09), 3.)); vec3 h = c - vec3(-.9, 3.4, .25); h.xy = rot(.5) * h.xy; r = pick(r, vec2(smax(ball(h, vec3(.8, .75, .8)), -h.y, .1), 1.)); r = pick(r, vec2(length(h) - .34, 17.)); }
#else
#if VAR == 3
  { vec3 c = p - vec3(0, 4.35, -2.2); r = pick(r, vec2(block(c, vec3(3.7, 2.15, .25), .4, .14), 2.)); r = pick(r, vec2(block(c - vec3(0, 0, .2), vec3(3.4, 1.86, .12), .3, .08), 17.));
    float b = 1. + .08 * sin(uT * 12.566); r = pick(r, vec2(tri(c - vec3(.1, .05, .5), 1.75 * b), 1.)); r = pick(r, vec2(heart(c - vec3(-2.5, -.9 + .2 * sin(uT * 6.2832), .5), .8), 5.)); r = pick(r, vec2(length(c - vec3(2.4, 1. + .2 * sin(uT * 6.2832), .45)) - .42, 2.));
    vec3 l = p - vec3(0, 1., -2.3); l.x = abs(l.x) - 2.4; r = pick(r, vec2(cap(l, vec3(0, 1.4, 0), vec3(0, -1.2, 0), .16), 19.)); }
#endif
  for (int i = 0; i < 4; i++) { float k = float(i), hop = max(sin(uT * 12.566 + k * 1.7), 0.); vec3 c = p - vec3(-3.45 + 2.3 * k, 0, VAR == 3 ? 1.2 : .4 + .3 * mod(k, 2.));
    if (VAR == 3) c.xz = -c.xz;
    vec2 g = mascot(c / 1.08, k, vec4(.06 * (1. - hop), .06 * sin(uT * 6.2832 + k), hop * .4, hop * .1), vec4(mix(-.5, .9, hop), mix(-.4, 1., hop), step(.7, hop), 0.)); g.x *= 1.08; r = pick(r, g); }
#endif
#endif
#if LAYER == 22
#if VAR == 0
  // The mark: uPose lifts and squashes the amber and the indigo block. uPose2 and uFace.x lift the letters.
  vec3 a = p - vec3(-20.7, 2.6 + uPose.x, -.5), b = p - vec3(-17.7, -.4 + uPose.z, .1);
  a.y /= 1. - uPose.y; b.y /= 1. - uPose.w;
  r = pick(r, vec2(block(a - vec3(0, 3.5, 0), vec3(3.6, 3.6, 1.1), 2.1, .5) * .8, 1.));
  r = pick(r, vec2(block(b - vec3(0, 3.5, 0), vec3(3.6, 3.6, 1.1), 2.1, .5) * .8, 2.));
  vec3 c = p - vec3(-19.2, 4.6 + .5 * (uPose.x + uPose.z), 1.15);
  r = pick(r, vec2(max(leaf(c.xy, 2.05, 2.), abs(c.z) - .3), 13.));
  for (int i = 0; i < 5; i++) {
    float up = i == 0 ? uPose2.x : i == 1 ? uPose2.y : i == 2 ? uPose2.z : i == 3 ? uPose2.w : uFace.x;
    vec2 l = letter(p - vec3(0, up, 0), i); r = pick(r, vec2(l.x, l.y > 2.5 && l.y < 3.5 ? 20. : l.y > 10. ? 2. : 1.));
  }
#elif VAR == 1
  // A flattened pebble: uPose holds half its width and height, uVar its colour.
  r = pick(r, vec2(block(p, vec3(uPose.xy, .75), min(uPose.x, uPose.y) - .01, .42), uVar));
#else
  r = pick(r, vec2(smax(block(p, vec3(5.6, 9.1, .8), 1.7, .5), -box2(p.xy, vec2(4.35, 7.75), .7), .45), uVar));
#endif
#endif
#if LAYER == 23
  r = agent(p / 1.3, uPose, uPose2); r.x *= 1.3;
#if VAR == 0
  { // A board with a plan that goes up.
    vec3 c = p - vec3(-2.05, 2.15, -1.15); c.xz = rot(-.22) * c.xz;
    r = pick(r, vec2(block(c, vec3(1.22, .98, .1), .2, .07), 3.)); r = pick(r, vec2(block(c - vec3(0, 0, .09), vec3(1.05, .8, .05), .12, .04), 13.));
    for (int i = 0; i < 4; i++) { float k = float(i), b = .13 + .13 * k; r = pick(r, vec2(block(c - vec3(-.72 + .42 * k, -.62 + b, .17), vec3(.14, b, .06), .06, .04), i == 0 ? 11. : i == 1 ? 2. : i == 2 ? 10. : 1.)); }
    vec3 a = c - vec3(0, .12, .2); r = pick(r, vec2(cap(a, vec3(-.76, -.2, 0), vec3(.5, .4, 0), .05), 5.)); a -= vec3(.6, .45, 0); a.xy = rot(-.44) * a.xy; r = pick(r, vec2(tri(a, .3), 5.));
    vec3 l = p - vec3(-2.05, 0, -1.3); l.x = abs(l.x) - .75; r = pick(r, vec2(cap(l, vec3(0, 1.3, 0), vec3(.2, 0, .1), .07), 19.)); }
#elif VAR == 3
  { // Likes on their way up.
    vec3 c = p - vec3(1.95, 3.75 + .12 * uT, .1); c.xy = rot(-.1) * c.xy;
    r = pick(r, vec2(smin(block(c, vec3(.62, .46, .16), .3, .1), cap(c, vec3(-.3, -.3, 0), vec3(-.48, -.66, 0), .09), .12), 5.)); r = pick(r, vec2(heart(c - vec3(0, .02, .2), .42), 13.)); }
#endif
#endif
#if LAYER >= 10 && LAYER != 19 && LAYER != 20
  r.x += w * .3;
#endif
#if LAYER == 4
  float c = ball(p - vec3(0, 3., 0), vec3(1.5, .55, .5));
  c = smin(c, ball(p - vec3(-.45, 3.4, 0), vec3(.75, .62, .5)), .3);
  c = smin(c, ball(p - vec3(.5, 3.28, 0), vec3(.6, .48, .45)), .3);
  r = vec2(c + w * .8, 13.);
#endif
  return r;
}

vec3 colour(float m){
  if (m < 1.5) return AMBER;
  if (m < 2.5) return INDIGO;
  if (m < 3.5) return CREAM;
  if (m < 4.5) return INK;
  if (m < 5.5) return vec3(1., .22, .07);
  if (m < 6.5) return vec3(1.);
  if (m < 7.5) return vec3(1., .78, .50);   // far hills, washed out
  if (m < 8.5) return vec3(.62, .62, .98);
  if (m < 9.5) return vec3(.98, .88, .72);
  if (m < 10.5) return vec3(1., .66, .22);  // light amber
  if (m < 11.5) return vec3(.36, .37, .96); // light indigo
  if (m < 12.5) return vec3(.88, .765, .615);
  if (m > 19.5) return vec3(.022, .02, .036); // ink clay
  if (m > 18.5) return vec3(.15, .055, .025); // dark wood
  if (m > 17.5) return vec3(.13, .30, .10);  // leaves
  if (m > 16.5) return vec3(1., .80, .48);   // lamps, windows and screens
  if (m > 15.5) return vec3(.80, .36, .17);  // painted wall
  if (m > 14.5) return vec3(.50, .235, .09); // table
  if (m > 13.5) return vec3(.05, .05, .27);  // night ground
  return vec3(1., .97, .92);                // cloud
}

// Fingerprints: ridged ovals pressed here and there.
float prints(vec2 u){
  float h = 0.;
  for (int i = -1; i <= 1; i++) for (int j = -1; j <= 1; j++) {
    vec2 c = floor(u) + vec2(i, j);
    float a = hash(c + 3.1);
    if (a < .42) continue;
    vec2 q = u - c - vec2(hash(c), hash(c + 7.7));
    q = rot(a * 9.) * q; q.y *= .68;
    float l = length(q);
    float fade = smoothstep(.42, .12, l);
    h += fade * (sin(l * 92. + 2.2 * sin(q.x * 8. + a * 20.)) * .5 - .9 * fade);
  }
  return h;
}
float bump(vec3 p, vec3 n, float m){
  vec3 a = abs(n);
  vec2 u = a.z > a.x && a.z > a.y ? p.xy : (a.y > a.x ? p.xz : p.zy);
#if LAYER == 3 || LAYER == 23
  float s = 1.9;
#else
  float s = LAYER >= 10 && LAYER != 19 ? 1.15 : .82;
#endif
  float h = prints(u * s) * .0044 / s * smoothstep(.62, .8, max(a.x, max(a.y, a.z))) + noise(p * 9.) * .012 + noise(p * 31.) * .0022;
  return m > 14.5 && m < 15.5 ? noise(p * vec3(1.5, 9., 16.)) * .01 : m > 3.5 && m < 6.5 ? 0. : h;
}
vec3 normalAt(vec3 p){
  // Four samples in a loop, so the scene is compiled once here instead of six times.
  vec3 n = vec3(0.);
  for (int i = 0; i < 4; i++) {
    vec3 e = i == 0 ? vec3(1, -1, -1) : i == 1 ? vec3(-1, -1, 1) : i == 2 ? vec3(-1, 1, -1) : vec3(1);
    n += e * map(p + e * .004).x;
  }
  return normalize(n);
}
float shadow(vec3 o, vec3 d){
  float r = 1., t = .06;
  for (int i = 0; i < 56; i++) { float h = map(o + d * t).x; r = min(r, 7. * h / t); t += clamp(h * .8, .03, .45); if (r < .002 || t > 14.) break; }
  r = clamp(r, 0., 1.); return r * r * (3. - 2. * r);
}
float occlusion(vec3 p, vec3 n){
  float o = 0., s = 1.;
  for (int i = 1; i <= 6; i++) { float h = .09 * float(i * i) * .55; o += (h - map(p + n * h).x) * s; s *= .62; }
  return clamp(1. - .62 * o, 0., 1.);
}

const vec3 SUN = vec3(-.48, .72, .5);

void main(){
  vec2 f = (gl_FragCoord.xy + uOffset) / uSize;
  f = uRect.xy + f * uRect.zw;
  // Long lens, looking slightly down. The frame is 24 x 10 units where the blocks stand.
  vec3 ta = vec3(uAim, 0.), ro = ta + uDist * vec3(sin(uCam.x) * cos(uCam.y), sin(uCam.y), cos(uCam.x) * cos(uCam.y));
  vec3 ww = normalize(ta - ro), uu = normalize(cross(ww, vec3(0, 1, 0))), vv = cross(uu, ww);
  float dist = length(ta - ro);
  vec3 rd = normalize(ww * dist + uu * (f.x - .5) * uCam.z + vv * (f.y - .5) * uCam.w);
  float t = max(uDist - 16.6, .1); vec2 h; float hit = 0.;
  for (int i = 0; i < (FILM == 1 ? 220 : 170); i++) { h = map(ro + rd * t); if (h.x < .0012) { hit = 1.; break; } t += h.x * .72; if (t > uDist + (LAYER == 20 ? 28. : 19.4)) break; }
  vec3 L = normalize(SUN);
  vec4 o = vec4(0.);
  if (hit > .5) {
    vec3 p = ro + rd * t, n0 = normalAt(p), n = n0;
    vec2 e = vec2(.006, 0);
    float b = bump(p, n0, h.y);
    vec3 g = vec3(bump(p + e.xyy, n0, h.y) - b, bump(p + e.yxy, n0, h.y) - b, bump(p + e.yyx, n0, h.y) - b) / e.x;
    n = normalize(n0 - (g - n0 * dot(g, n0)));
    vec3 c = colour(h.y);
    c *= .94 + .12 * noise(p * 2.3 + 4.);
    if (h.y > 14.5 && h.y < 15.5) { // planks and grain
      float pl = p.z / 1.7, id = floor(pl), g = noise(vec3(p.x * .7 + id * 7., p.z * 11., id));
      c *= (.62 + .6 * g) * (.86 + .28 * hash(vec2(id, 3.))) * (1. - .6 * smoothstep(.475, .5, abs(fract(pl) - .5)));
    }
#if LAYER == 18
    gCast = 1.;
#endif
    float sh = shadow(p + n0 * .02, L), ao = occlusion(p, n0);
    float wrap = clamp((dot(n, L) + .28) / 1.28, 0., 1.);
    vec3 warm = vec3(1.12, 1.0, .86), sky = vec3(.80, .86, 1.0), bounce = vec3(1.0, .82, .62);
    vec3 light = warm * wrap * mix(.12, 1., sh) * .98 + sky * (.5 + .5 * n.y) * .36 * ao + bounce * (.5 - .5 * n.y) * .26 * ao;
    // Light that seeps through thin clay, seen at grazing angles.
    float rim = pow(1. - max(dot(n, -rd), 0.), 3.);
    vec3 col = c * light + c * rim * .16 * ao;
    float sp = pow(max(dot(n, normalize(L - rd)), 0.), h.y > 3.5 && h.y < 4.5 ? 60. : 16.);
    col += sp * sh * (h.y > 3.5 && h.y < 4.5 ? .5 : .045);
#if LAYER == 0
    col = mix(col, vec3(.97, .93, .86), .42 + .3 * smoothstep(4.5, 0., p.y));
#endif
    if (h.y > 16.5 && h.y < 17.5) col = c * (1.05 + .15 * noise(p * 1.4));
    col = pow(clamp(col, 0., 1.), vec3(1. / 2.2));
    o = vec4(col, 1.);
  }
#if LAYER == 23
  else {
    // The shadow on the ground, soft at the picture's edges.
    float tp = (.05 - ro.y) / rd.y; vec3 p = ro + rd * tp;
    if (p.z > -2.6) {
      float sh = shadow(p + vec3(0, .02, 0), L);
      vec2 cc = p.xz / vec2(1.35, .95);
      float contact = exp(-dot(cc, cc) * 2.2) * (1. - smoothstep(0., .7, uPose.z));
      float a = 1. - (1. - (1. - sh) * .32) * (1. - contact * .3);
      vec2 edge = smoothstep(vec2(0.), vec2(.1), f) * smoothstep(vec2(1.), vec2(.86), f);
      a *= edge.x * edge.y;
      o = vec4(vec3(.20, .10, .07) * a, a);
    }
  }
#endif
#if LAYER == 3
  else {
    // Only the shadow the mascot drops on the ground.
    float tp = (.1 - ro.y) / rd.y; vec3 p = ro + rd * tp;
    if (p.z > .62 && uDrop.x < .5) {
      float sh = shadow(p + vec3(0, .02, 0), L);
      vec2 cc = (p.xz - vec2(0., 2.6)) / vec2(1.35, .95);
      float contact = exp(-dot(cc, cc) * 2.2) * (1. - smoothstep(0., .7, uPose.z));
      float a = 1. - (1. - (1. - sh) * .34 * smoothstep(.7, 1.7, p.z) * smoothstep(2.9, 1.9, p.x)) * (1. - contact * .34);
      o = vec4(vec3(.20, .10, .07) * a, a);
    }
  }
#endif
#if LAYER >= 10 && LAYER != 13 && LAYER != 18 && LAYER < 19 && FILM == 0
  else {
    // The soft shadow under a small set.
    float tp = ((LAYER == 16 ? -.8 : -.8) - ro.y) / rd.y; vec3 p = ro + rd * tp;
    float sh = shadow(p + vec3(0, .02, 0), L), near = map(p).x;
    float a = 1. - (1. - (1. - sh) * .2) * (1. - .3 * exp(-near * 2.6));
    vec2 edge = smoothstep(vec2(0.), vec2(.1), f) * smoothstep(vec2(1.), vec2(.9), f);
    a *= edge.x * edge.y;
    o = vec4(vec3(.16, .09, .12) * a, a);
  }
#endif
  gl_FragColor = o;
}
