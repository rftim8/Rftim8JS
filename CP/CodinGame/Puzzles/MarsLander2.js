/**
 * Save the Planet.
 * Use less Fossil Fuel.
 **/

MarsLander2();

function MarsLander2(N, inputs) {
    const [G, maxHspeed, maxVspeed] = [3.711, 20, 40];
    const rad2deg = radians => radians * 180 / Math.PI;
    let [lastX, lastY, startX, endX, landingY] = [-1, -1, -1, -1, -1];
    for (let i = 0; i < N; i++) {
        const landX = parseInt(inputs[0]); // X coordinate of a surface point. (0 to 6999)
        const landY = parseInt(inputs[1]); // Y coordinate of a surface point. By linking all the points together in a sequential fashion, you form the surface of Mars.
        if (lastY === landY && -1 === startX)
            [startX, landingY] = [lastX, landY];
        else if (-1 !== startX && -1 === endX)
            endX = lastX;
        [lastX, lastY] = [landX, landY];
    }
    // game loop
    while (true) {
        const X = parseInt(inputs[0]);
        const Y = parseInt(inputs[1]);
        const HS = parseInt(inputs[2]); // the horizontal speed (in m/s), can be negative.
        const VS = parseInt(inputs[3]); // the vertical speed (in m/s), can be negative.
        const F = parseInt(inputs[4]); // the quantity of remaining fuel in liters.
        const R = parseInt(inputs[5]); // the rotation angle in degrees (-90 to 90).
        const P = parseInt(inputs[6]); // the thrust power (0 to 4).
        const speed = Math.sqrt(Math.pow(HS, 2) + Math.pow(VS, 2));
        const aimAngle = rad2deg(Math.acos(G / 4));
        let [angle, acc] = [0, 4];
        if (!(startX <= X && X <= endX)) {
            if ((X < startX && HS < 0) || (endX < X && HS > 0) || Math.abs(HS) > 4 * maxHspeed) {
                angle = ~~rad2deg(Math.asin(HS / speed));
            }
            else if (Math.abs(HS) < 2 * maxHspeed) {
                angle = ~~((X < startX) ? -aimAngle : (endX < X) ? aimAngle : 0);
            }
            else if (VS >= 0)
                acc = 3;
        }
        else {
            if (Y < 200 + landingY)
                acc = 3;
            else if (Math.abs(HS) <= maxHspeed - 5 && Math.abs(VS) <= maxVspeed - 5)
                acc = 2;
            else
                angle = ~~rad2deg(Math.asin(HS / speed));
        }
        console.log(angle, acc);
    }
}