function showAid(type) {

    const result = document.getElementById("result");

    if (type === "burn") {
        result.innerHTML = `
        <h2>🔥 Burns</h2>
        <p>1. Cool the burn under running water for 20 minutes.</p>
        <p>2. Remove tight clothing or jewelry.</p>
        <p>3. Cover with a clean cloth.</p>
        <p>4. Do not apply ice or toothpaste.</p>
        `;
    }

    else if (type === "bleeding") {
        result.innerHTML = `
        <h2>🩸 Bleeding</h2>
        <p>1. Apply direct pressure.</p>
        <p>2. Raise the injured area.</p>
        <p>3. Use a clean cloth or bandage.</p>
        <p>4. Seek medical help if severe.</p>
        `;
    }

    else if (type === "heart") {
        result.innerHTML = `
        <h2>❤️ Heart Attack</h2>
        <p>1. Call emergency services immediately.</p>
        <p>2. Keep the person calm.</p>
        <p>3. Loosen tight clothing.</p>
        <p>4. If prescribed, give aspirin.</p>
        `;
    }

    else if (type === "snake") {
        result.innerHTML = `
        <h2>🐍 Snake Bite</h2>
        <p>1. Keep the person still.</p>
        <p>2. Keep the bitten area below heart level.</p>
        <p>3. Remove rings or tight items.</p>
        <p>4. Get medical help immediately.</p>
        `;
    }

    else if (type === "fracture") {
        result.innerHTML = `
        <h2>🤕 Fracture</h2>
        <p>1. Keep the injured part still.</p>
        <p>2. Do not move the bone.</p>
        <p>3. Apply ice wrapped in a cloth.</p>
        <p>4. Get medical help immediately.</p>
        `;
    }

    else if (type === "fainting") {
        result.innerHTML = `
        <h2>😵 Fainting</h2>
        <p>1. Lay the person flat.</p>
        <p>2. Raise the legs slightly.</p>
        <p>3. Loosen tight clothing.</p>
        <p>4. Seek medical help if needed.</p>
        `;
    }

    else if (type === "choking") {
        result.innerHTML = `
        <h2>🫁 Choking</h2>
        <p>1. Encourage coughing.</p>
        <p>2. Give 5 back blows.</p>
        <p>3. Give abdominal thrusts.</p>
        <p>4. Call emergency services.</p>
        `;
    }

    else if (type === "shock") {
        result.innerHTML = `
        <h2>⚡ Electric Shock</h2>
        <p>1. Turn off the power source.</p>
        <p>2. Do not touch the person directly.</p>
        <p>3. Call emergency services.</p>
        <p>4. Check breathing.</p>
        `;
    }

    else if (type === "nose") {
        result.innerHTML = `
        <h2>🩸 Nose Bleeding</h2>
        <p>1. Sit upright.</p>
        <p>2. Lean forward.</p>
        <p>3. Pinch the nose for 10 minutes.</p>
        <p>4. Seek help if bleeding continues.</p>
        `;
    }

    else if (type === "insect") {
        result.innerHTML = `
        <h2>🐝 Insect Bite</h2>
        <p>1. Remove the stinger if present.</p>
        <p>2. Wash the area.</p>
        <p>3. Apply a cold compress.</p>
        <p>4. Get help if there is difficulty breathing.</p>
        `;
    }

    else if (type === "heat") {
        result.innerHTML = `
        <h2>☀️ Heat Stroke</h2>
        <p>1. Move to a cool place.</p>
        <p>2. Drink water if conscious.</p>
        <p>3. Apply cool cloths.</p>
        <p>4. Seek medical help immediately.</p>
        `;
    }

    else if (type === "dog") {
        result.innerHTML = `
        <h2>🐕 Dog Bite</h2>
        <p>1. Wash the wound with soap and water.</p>
        <p>2. Apply a clean bandage.</p>
        <p>3. Stop bleeding if needed.</p>
        <p>4. Visit a doctor immediately.</p>
        `;
    }

    else if (type === "poison") {
        result.innerHTML = `
        <h2>🤢 Poisoning</h2>
        <p>1. Call emergency services.</p>
        <p>2. Do not force vomiting.</p>
        <p>3. Keep the person calm.</p>
        <p>4. Find out what was swallowed.</p>
        `;
    }

    else if (type === "cpr") {
        result.innerHTML = `
        <h2>🚑 CPR</h2>
        <p>1. Call emergency services.</p>
        <p>2. Place hands in the center of the chest.</p>
        <p>3. Push hard and fast.</p>
        <p>4. Continue until help arrives.</p>
        `;
    }

    else {
        result.innerHTML = `
        <h2>⚠️ Emergency</h2>
        <p>No instructions available.</p>
        `;
    }
}