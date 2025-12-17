 // Translations
    const translations = {
      fr: {
        title: "⚡ Simulation Interactive de la Force Électrique ⚡",
        theoryTitle: "📚 Théorie de l'Électrostatique",
        coulombLaw: "Loi de Coulomb",
        coulombDesc: "La force électrique entre deux charges ponctuelles est directement proportionnelle au produit des charges et inversement proportionnelle au carré de la distance qui les sépare.",
        coulombExplain: "où k = 8.99 × 10⁹ N·m²/C² est la constante de Coulomb.",
        electricField: "Champ Électrique",
        fieldDesc: "Le champ électrique représente la force par unité de charge en un point de l'espace. Il est créé par des charges électriques et décrit comment ces charges influencent l'espace environnant.",
        fieldExplain: "Le champ électrique s'exprime en Volt par mètre (V/m) ou en Newton par Coulomb (N/C).",
        electricPotential: "Potentiel Électrique",
        potentialDesc: "Le potentiel électrique en un point représente l'énergie potentielle par unité de charge. C'est le travail nécessaire pour amener une charge depuis l'infini jusqu'à ce point.",
        potentialExplain: "Le potentiel électrique s'exprime en Volt (V). La différence de potentiel crée un champ électrique.",
        superposition: "Principe de Superposition",
        superpositionDesc: "Lorsque plusieurs charges sont présentes, la force totale exercée sur une charge est la somme vectorielle de toutes les forces individuelles exercées par chaque charge.",
        superpositionExplain: "Ce principe permet de calculer des systèmes complexes en additionnant les contributions de chaque charge.",
        constantName: "Constante",
        constantSymbol: "Symbole",
        constantValue: "Valeur",
        constantUnit: "Unité",
        coulombConstant: "Constante de Coulomb",
        vacuumPermittivity: "Permittivité du vide",
        elementaryCharge: "Charge élémentaire",
        positiveCharges: "Charges positives",
        negativeCharges: "Charges négatives",
        pointMCharge: "Charge du point M",
        positive: "+ (positive)",
        negative: "− (négative)",
        scale: "Échelle (1 cm = ?)",
        generateBtn: "🔄 Générer Nouvelles Charges",
        canvasHeader: "🎯 Zone de Simulation - Glissez-déposez les charges",
        legendTitle: "📋 Légende",
        legendPositive: "Charge positive (+)",
        legendNegative: "Charge négative (−)",
        legendPointM: "Point M (fixe)",
        resultsTitle: "📊 Résultats des Calculs",
        resultsPlaceholder: "Générez des charges pour voir les résultats...",
        projectTitle: "📚 Projet de l'Électrostatique",
        firstName: "👤 Prénom :",
        lastName: "📝 Nom :",
        phone: "📞 Numéro :",
        email: "📧 Email :",
        distance: "📏 Distance",
        force: "⚡ Force",
        field: "🌊 Champ E",
        potential: "🔋 Potentiel V",
        totalForce: "🎯 Force Résultante sur M",
        totalFx: "➡️ Fx total",
        totalFy: "⬆️ Fy total",
        intensity: "⚡ Intensité",
        angle: "📐 Angle"
      },
      en: {
        title: "⚡ Interactive Electric Force Simulation ⚡",
        theoryTitle: "📚 Electrostatics Theory",
        coulombLaw: "Coulomb's Law",
        coulombDesc: "The electric force between two point charges is directly proportional to the product of the charges and inversely proportional to the square of the distance between them.",
        coulombExplain: "where k = 8.99 × 10⁹ N·m²/C² is Coulomb's constant.",
        electricField: "Electric Field",
        fieldDesc: "The electric field represents the force per unit charge at a point in space. It is created by electric charges and describes how these charges influence the surrounding space.",
        fieldExplain: "The electric field is expressed in Volts per meter (V/m) or Newtons per Coulomb (N/C).",
        electricPotential: "Electric Potential",
        potentialDesc: "The electric potential at a point represents the potential energy per unit charge. It is the work required to bring a charge from infinity to that point.",
        potentialExplain: "The electric potential is expressed in Volts (V). The potential difference creates an electric field.",
        superposition: "Superposition Principle",
        superpositionDesc: "When multiple charges are present, the total force exerted on a charge is the vector sum of all individual forces exerted by each charge.",
        superpositionExplain: "This principle allows us to calculate complex systems by adding the contributions from each charge.",
        constantName: "Constant",
        constantSymbol: "Symbol",
        constantValue: "Value",
        constantUnit: "Unit",
        coulombConstant: "Coulomb's Constant",
        vacuumPermittivity: "Vacuum Permittivity",
        elementaryCharge: "Elementary Charge",
        positiveCharges: "Positive Charges",
        negativeCharges: "Negative Charges",
        pointMCharge: "Point M Charge",
        positive: "+ (positive)",
        negative: "− (negative)",
        scale: "Scale (1 cm = ?)",
        generateBtn: "🔄 Generate New Charges",
        canvasHeader: "🎯 Simulation Area - Drag and drop charges",
        legendTitle: "📋 Legend",
        legendPositive: "Positive charge (+)",
        legendNegative: "Negative charge (−)",
        legendPointM: "Point M (fixed)",
        resultsTitle: "📊 Calculation Results",
        resultsPlaceholder: "Generate charges to see results...",
        projectTitle: "📚 Electrostatics Project",
        firstName: "👤 First Name:",
        lastName: "📝 Last Name:",
        phone: "📞 Phone:",
        email: "📧 Email:",
        distance: "📏 Distance",
        force: "⚡ Force",
        field: "🌊 Field E",
        potential: "🔋 Potential V",
        totalForce: "🎯 Resultant Force on M",
        totalFx: "➡️ Total Fx",
        totalFy: "⬆️ Total Fy",
        intensity: "⚡ Magnitude",
        angle: "📐 Angle"
      }
    };

    let currentLang = 'fr';
    let isDarkMode = false;

    const themeBtn = document.getElementById('themeBtn');
    const langBtn = document.getElementById('langBtn');

    themeBtn.addEventListener('click', () => {
      isDarkMode = !isDarkMode;
      document.body.classList.toggle('dark-mode');
      themeBtn.textContent = isDarkMode ? '☀️' : '🌓';
      draw();
      computeForces();
    });

    langBtn.addEventListener('click', () => {
      currentLang = currentLang === 'fr' ? 'en' : 'fr';
      langBtn.textContent = currentLang === 'fr' ? 'ANG' : 'FR';
      updateLanguage();
      computeForces();
    });

    function updateLanguage() {
      const elements = document.querySelectorAll('[data-i18n]');
      elements.forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[currentLang][key]) {
          if (el.tagName === 'OPTION') {
            el.textContent = translations[currentLang][key];
          } else {
            el.textContent = translations[currentLang][key];
          }
        }
      });
    }

    const canvas = document.getElementById('simulationCanvas');
    const ctx = canvas.getContext('2d');
    const resultsDiv = document.getElementById('results');
    const scaleSelect = document.getElementById('scale');
    const chargeMSelect = document.getElementById('chargeM');
    const nbPositiveInput = document.getElementById('nbPositive');
    const nbNegativeInput = document.getElementById('nbNegative');
    const generateBtn = document.getElementById('generateBtn');

    let scale = parseFloat(scaleSelect.value);
    let qM = parseFloat(chargeMSelect.value);
    let charges = [];
    const M = { x: 350, y: 350 };
    const k = 9e9;

    function generateCharges() {
      const nbPos = parseInt(nbPositiveInput.value);
      const nbNeg = parseInt(nbNegativeInput.value);
      charges = [];

      for (let i = 0; i < nbPos; i++) {
        charges.push({ 
          x: Math.random() * 600 + 50, 
          y: Math.random() * 600 + 50, 
          q: 1, 
          dragging: false, 
          name: `q${i + 1}` 
        });
      }
      
      for (let i = 0; i < nbNeg; i++) {
        charges.push({ 
          x: Math.random() * 600 + 50, 
          y: Math.random() * 600 + 50, 
          q: -1, 
          dragging: false, 
          name: `q${nbPos + i + 1}` 
        });
      }

      draw();
      computeForces();
    }

    canvas.addEventListener('mousedown', e => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      for (let charge of charges) {
        if (Math.hypot(charge.x - x, charge.y - y) < 20) {
          charge.dragging = true;
          canvas.style.cursor = 'grabbing';
        }
      }
    });

    canvas.addEventListener('mouseup', () => {
      charges.forEach(charge => charge.dragging = false);
      canvas.style.cursor = 'crosshair';
      computeForces();
    });

    canvas.addEventListener('mousemove', e => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      charges.forEach(charge => {
        if (charge.dragging) {
          charge.x = Math.max(20, Math.min(680, x));
          charge.y = Math.max(20, Math.min(680, y));
          draw();
        }
      });
    });

    scaleSelect.addEventListener('change', () => {
      scale = parseFloat(scaleSelect.value);
      computeForces();
    });

    chargeMSelect.addEventListener('change', () => {
      qM = parseFloat(chargeMSelect.value);
      draw();
      computeForces();
    });

    generateBtn.addEventListener('click', generateCharges);

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      drawGrid();
      drawAxes();
      charges.forEach(charge => drawCharge(charge));
      drawPointM();
    }

    function drawGrid() {
      ctx.strokeStyle = isDarkMode ? '#4a5f7f' : '#e9ecef';
      ctx.lineWidth = 1;
      for (let i = 0; i <= canvas.width; i += 50) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, canvas.height);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(canvas.width, i);
        ctx.stroke();
      }
    }

    function drawAxes() {
      ctx.strokeStyle = isDarkMode ? '#74b9ff' : '#495057';
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 5]);
      
      ctx.beginPath();
      ctx.moveTo(0, M.y);
      ctx.lineTo(canvas.width, M.y);
      ctx.stroke();
      
      ctx.beginPath();
      ctx.moveTo(M.x, 0);
      ctx.lineTo(M.x, canvas.height);
      ctx.stroke();
      
      ctx.setLineDash([]);
      
      ctx.fillStyle = isDarkMode ? '#74b9ff' : '#495057';
      ctx.font = 'bold 14px Arial';
      ctx.fillText('X', canvas.width - 25, M.y - 10);
      ctx.fillText('Y', M.x + 10, 20);
    }

    function drawPointM() {
      ctx.beginPath();
      ctx.arc(M.x, M.y, 12, 0, Math.PI * 2);
      const gradient = ctx.createRadialGradient(M.x, M.y, 0, M.x, M.y, 12);
      gradient.addColorStop(0, '#51cf66');
      gradient.addColorStop(1, '#37b24d');
      ctx.fillStyle = gradient;
      ctx.fill();
      ctx.strokeStyle = '#2b8a3e';
      ctx.lineWidth = 3;
      ctx.stroke();
      
      ctx.fillStyle = 'white';
      ctx.font = 'bold 14px Arial';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('M', M.x, M.y);
      
      ctx.fillStyle = isDarkMode ? '#ecf0f1' : '#2b8a3e';
      ctx.font = 'bold 12px Arial';
      ctx.fillText(qM > 0 ? '(+)' : '(−)', M.x, M.y + 25);
    }

    function drawCharge(charge) {
      ctx.beginPath();
      ctx.arc(charge.x, charge.y, 18, 0, Math.PI * 2);
      
      const gradient = ctx.createRadialGradient(charge.x, charge.y, 0, charge.x, charge.y, 18);
      if (charge.q > 0) {
        gradient.addColorStop(0, '#ff6b6b');
        gradient.addColorStop(1, '#ee5a6f');
      } else {
        gradient.addColorStop(0, '#4dabf7');
        gradient.addColorStop(1, '#339af0');
      }
      ctx.fillStyle = gradient;
      ctx.fill();
      
      ctx.strokeStyle = isDarkMode ? '#ecf0f1' : '#2c3e50';
      ctx.lineWidth = 3;
      ctx.stroke();
      
      ctx.fillStyle = 'white';
      ctx.font = 'bold 20px Arial';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(charge.q > 0 ? '+' : '−', charge.x, charge.y);
      
      ctx.fillStyle = isDarkMode ? '#ecf0f1' : '#2c3e50';
      ctx.font = 'bold 13px Arial';
      ctx.fillText(charge.name, charge.x, charge.y - 30);
    }

    function drawArrow(x1, y1, x2, y2, color, width = 3) {
      const dx = x2 - x1;
      const dy = y2 - y1;
      const len = Math.sqrt(dx * dx + dy * dy);
      if (len === 0) return;

      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.stroke();

      const arrowSize = 12;
      const angle = Math.atan2(dy, dx);
      
      ctx.beginPath();
      ctx.moveTo(x2, y2);
      ctx.lineTo(
        x2 - arrowSize * Math.cos(angle - Math.PI / 6),
        y2 - arrowSize * Math.sin(angle - Math.PI / 6)
      );
      ctx.lineTo(
        x2 - arrowSize * Math.cos(angle + Math.PI / 6),
        y2 - arrowSize * Math.sin(angle + Math.PI / 6)
      );
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();
    }

    function computeForces() {
      let totalFx = 0;
      let totalFy = 0;
      const t = translations[currentLang];
      let resultHTML = `<h3 data-i18n="resultsTitle">${t.resultsTitle}</h3>`;

      charges.forEach((charge, i) => {
        const dx = (M.x - charge.x) * scale / 100;
        const dy = (M.y - charge.y) * scale / 100;
        const rSquared = dx * dx + dy * dy;
        const r = Math.sqrt(rSquared);
        
        if (r < 0.01) return;

        const F = k * Math.abs(charge.q * qM) / rSquared;
        const sign = charge.q * qM > 0 ? 1 : -1;
        const Fx = sign * F * dx / r;
        const Fy = sign * F * dy / r;

        totalFx += Fx;
        totalFy += Fy;

        const arrowScale = Math.min(80, Math.max(30, F / 1e8));
        const endX = charge.x + (Fx / F) * arrowScale;
        const endY = charge.y + (Fy / F) * arrowScale;
        
        drawArrow(charge.x, charge.y, endX, endY, charge.q > 0 ? '#ff6b6b' : '#4dabf7', 2);

        const Ex = k * Math.abs(qM) * Math.abs(dx) / (r * r * r);
        const Ey = k * Math.abs(qM) * Math.abs(dy) / (r * r * r);
        const E = Math.sqrt(Ex * Ex + Ey * Ey);
        const V = k * Math.abs(qM) / r;

        resultHTML += `
          <div class="force-item">
            <div class="force-label">${charge.q > 0 ? '🔴' : '🔵'} ${charge.name} → M</div>
            <div class="force-details">
              ${t.distance} : <span class="force-value">${r.toFixed(3)} m</span><br>
              ${t.force} : <span class="force-value">${F.toExponential(2)} N</span><br>
              ${t.field} : <span class="force-value">${E.toExponential(2)} V/m</span><br>
              ${t.potential} : <span class="force-value">${V.toExponential(2)} V</span>
            </div>
          </div>
        `;
      });

      const Ftotal = Math.sqrt(totalFx * totalFx + totalFy * totalFy);
      const angle = Math.atan2(totalFy, totalFx) * (180 / Math.PI);

      if (Ftotal > 0) {
        const arrowScale = Math.min(120, Math.max(50, Ftotal / 1e8));
        const endX = M.x + (totalFx / Ftotal) * arrowScale;
        const endY = M.y + (totalFy / Ftotal) * arrowScale;
        drawArrow(M.x, M.y, endX, endY, isDarkMode ? '#74b9ff' : '#2c3e50', 5);
      }

      resultHTML += `
        <div class="force-item total">
          <div class="force-label">${t.totalForce}</div>
          <div class="force-details">
            ${t.totalFx} : <span class="force-value">${totalFx.toExponential(2)} N</span><br>
            ${t.totalFy} : <span class="force-value">${totalFy.toExponential(2)} N</span><br>
            ${t.intensity} : <span class="force-value">${Ftotal.toExponential(2)} N</span><br>
            ${t.angle} : <span class="force-value">${angle.toFixed(2)}°</span>
          </div>
        </div>
      `;

      resultsDiv.innerHTML = resultHTML;
    }

    generateCharges();