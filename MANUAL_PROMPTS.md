# Manual de Prompts de Imágenes e Ilustraciones Médicas (AISO v3.1)
## Dra. Thamara García Arce — Ginecología y Obstetricia
**Ciudad:** Tampico, Tamaulipas

**Nota de discreción clínica (ver AGENTS.md §5):** este catálogo incluye temas íntimos de salud femenina (flujo vaginal, lesiones vulvares, embarazo, mamas). La discreción NO significa vaciar el contenido clínico — una imagen tan genérica que no comunica nada sobre el padecimiento real es tan incorrecta como una explícita. Reglas aplicadas en todo el archivo:
- **Cada prompt nombra el diagnóstico/síntoma/servicio real exacto** en una línea de "Contexto clínico".
- **Para anatomía**, ilustración 3D abstracta/esquemática con contexto corporal real (silueta de referencia, nunca tejido/órgano aislado sin ubicación reconocible), sin genitales explícitos.
- **Para síntomas**, la persona debe verse sintiendo el malestar real (gesto de incomodidad, mano en la zona, expresión tensa) — nunca neutral ni feliz.
- **Para temas sensibles** (secreción vaginal, úlceras/verrugas vulvares, salida de líquido por las mamas), se sugiere el hecho vía entorno + reacción humana, nunca el elemento gráfico literal — ejemplo: secreción anormal → mujer revisando ropa interior con gesto de preocupación en el baño, sin mostrar la secreción.
- Cero desnudez, cero genitales explícitos, cero sangre, cero pacientes reales identificables.

---

## 🤖 PROMPT INICIAL DE CONTEXTO MASTER

```text
Rol: Experto en generación de imágenes e ilustraciones médicas fotorrealistas de nivel premium para marketing de salud en Ginecología y Obstetricia.
Tono: Cálido, profesional y tranquilizador — nunca clínico-frío, nunca sexualizado ni explícito, pero SIEMPRE representando el padecimiento real.
Estilo: (1) ilustración 3D médica elegante y esquemática con contexto corporal (silueta de referencia + acercamiento, nunca órgano aislado, nunca genitales explícitos) para anatomía; (2) fotografía editorial cálida de una mujer sintiendo el síntoma real, o de la interacción médico-paciente, para síntomas y servicios.
Identidad visual OBLIGATORIA (paleta real derivada del logotipo): rosa-mauve (#C46E89), vino profundo (#853E55), fondo crema cálido con tinte rosa (#FDF2F5) — motivo de "luna creciente" del logo como elemento decorativo opcional de fondo, nunca literal en cada imagen.
Restricciones: Cero desnudez, cero genitales explícitos, cero sangre, cero pacientes reales identificables. Prohibidos hologramas, neones, HUDs futuristas. Cero texto/marcas de agua en la imagen.
Formato: JPG horizontal 16:10 (--ar 16:10 --v 6.0).
Suffixes: elegant abstract 3D medical illustration OR warm editorial photography, 8k, gentle warm tones --ar 16:10 --v 6.0
Negative Prompt: nudity, explicit genitalia, gore, blood, sexualized imagery, hologram, neon, text, watermark, real identifiable patient.
Estas son instrucciones, no hagas imágenes todavía.
```

---

## 🩺 SECCIÓN 1: PROMPTS PARA ENFERMEDADES

### 1. Climaterio (Menopausia) (`public/images/diseases/climaterio-menopausia.jpg`)
```text
Contexto clínico: Climaterio (Menopausia).
Warm editorial photo of a woman in her late 40s fanning herself gently by a sunlit window at home, flushed cheeks, calm but visibly warm — a real bochorno moment, not a neutral pose.
Color Palette: Rosa-mauve (#C46E89) accent, warm cream tones.
Composition: Centered, soft focus background, generous negative space.
Suffixes: warm editorial photography, 8k, gentle warm tones --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark.
```

### 2. Cervicovaginitis (`public/images/diseases/cervicovaginitis.jpg`)
```text
Contexto clínico: Cervicovaginitis.
Warm editorial photo of a woman sitting on the edge of her bed, one hand resting on her lower abdomen over clothing, mild visible discomfort on her face, soft morning light suggesting she just noticed something was off.
Color Palette: Rosa-mauve (#C46E89) accent, warm cream tones.
Composition: Centered, soft focus background, generous negative space.
Suffixes: warm editorial photography, 8k, gentle warm tones --ar 16:10 --v 6.0
Negative Prompt: nudity, exposed body, text, watermark.
```

### 3. Miomatosis Uterina (`public/images/diseases/miomatosis-uterina.jpg`)
```text
Contexto clínico: Miomatosis Uterina.
Elegant abstract 3D medical illustration of a full female body silhouette with a translucent uterus visible in the lower abdomen, one or two smooth rounded nodules embedded in the uterine wall, educational, non-graphic, no genitalia.
Color Palette: Vino profundo (#853E55) uterus silhouette, rosa-mauve (#C46E89) nodules, warm cream background.
Composition: Centered, body silhouette with uterus highlighted, generous negative space.
Suffixes: elegant abstract 3D medical illustration, 8k, gentle warm tones --ar 16:10 --v 6.0
Negative Prompt: explicit anatomy, genitalia, gore, text, watermark.
```

### 4. Quiste de Ovario (`public/images/diseases/quiste-de-ovario.jpg`)
```text
Contexto clínico: Quiste de Ovario.
Elegant abstract 3D medical illustration of a full female body silhouette with translucent ovaries visible in the lower abdomen, one ovary showing a smooth rounded translucent cyst, educational, non-graphic, no genitalia.
Color Palette: Vino profundo (#853E55) silhouette, rosa-mauve (#C46E89) cyst highlight, warm cream background.
Composition: Centered, body silhouette with ovaries highlighted, generous negative space.
Suffixes: elegant abstract 3D medical illustration, 8k, gentle warm tones --ar 16:10 --v 6.0
Negative Prompt: explicit anatomy, genitalia, text, watermark.
```

### 5. Trastorno Menstrual (`public/images/diseases/trastorno-menstrual.jpg`)
```text
Contexto clínico: Trastorno Menstrual.
Warm editorial photo of a woman looking at a wall calendar with scattered, inconsistent marks across different dates, puzzled and concerned expression, bright home setting.
Color Palette: Rosa-mauve (#C46E89) accent, warm cream tones.
Composition: Centered, calendar and gesture both legible, generous negative space.
Suffixes: warm editorial photography, 8k, gentle warm tones --ar 16:10 --v 6.0
Negative Prompt: legible text on calendar, watermark.
```

### 6. Endometriosis (`public/images/diseases/endometriosis.jpg`)
```text
Contexto clínico: Endometriosis.
Elegant abstract 3D medical illustration of a full female body silhouette with a translucent uterus, small glowing highlight spots scattered around the uterus and ovaries representing displaced tissue, educational, non-graphic, no genitalia.
Color Palette: Vino profundo (#853E55) silhouette, rosa-mauve (#C46E89) highlight spots, warm cream background.
Composition: Centered, body silhouette with highlighted zone, generous negative space.
Suffixes: elegant abstract 3D medical illustration, 8k, gentle warm tones --ar 16:10 --v 6.0
Negative Prompt: explicit anatomy, genitalia, gore, text, watermark.
```

### 7. Síndrome de Ovario Poliquístico (SOP) (`public/images/diseases/sindrome-de-ovario-poliquistico.jpg`)
```text
Contexto clínico: Síndrome de Ovario Poliquístico (SOP).
Elegant abstract 3D medical illustration of a full female body silhouette with a translucent ovary showing a ring of several small translucent follicles arranged around its edge, educational, non-graphic, no genitalia.
Color Palette: Vino profundo (#853E55) silhouette, rosa-mauve (#C46E89) follicle highlights, warm cream background.
Composition: Centered, body silhouette with ovary highlighted, generous negative space.
Suffixes: elegant abstract 3D medical illustration, 8k, gentle warm tones --ar 16:10 --v 6.0
Negative Prompt: explicit anatomy, genitalia, text, watermark.
```

### 8. VPH y Verrugas Genitales (`public/images/diseases/vph-y-verrugas-genitales.jpg`)
```text
Contexto clínico: VPH y Verrugas Genitales.
Warm editorial photo of a female doctor and a seated patient in a bright consultation room, doctor pointing calmly at an anatomical diagram on a tablet while explaining, patient listening with attentive but slightly concerned expression, both fully clothed.
Color Palette: Rosa-mauve (#C46E89) and vino profundo (#853E55) decor accents, warm cream walls.
Composition: Centered, soft focus background, calm professional mood.
Suffixes: warm editorial photography, 8k, gentle warm tones --ar 16:10 --v 6.0
Negative Prompt: nudity, exposed body, text, watermark.
```

### 9. Incontinencia Urinaria (`public/images/diseases/incontinencia-urinaria.jpg`)
```text
Contexto clínico: Incontinencia Urinaria.
Elegant abstract 3D medical illustration of a full female body silhouette with a translucent pelvic floor support structure shown weakened beneath a simplified bladder shape, educational, non-graphic, no genitalia.
Color Palette: Vino profundo (#853E55) silhouette, rosa-mauve (#C46E89) bladder highlight, warm cream background.
Composition: Centered, symmetrical, generous negative space.
Suffixes: elegant abstract 3D medical illustration, 8k, gentle warm tones --ar 16:10 --v 6.0
Negative Prompt: explicit anatomy, genitalia, text, watermark.
```

### 10. Embarazo de Alto Riesgo (`public/images/diseases/embarazo-de-alto-riesgo.jpg`)
```text
Contexto clínico: Embarazo de Alto Riesgo.
Warm editorial photo of a pregnant woman reclined on an exam table, doctor's hands gently placing an ultrasound probe on her belly over a thin gown, both with calm focused expressions, bright clinic room, monitoring equipment softly visible in the background.
Color Palette: Rosa-mauve (#C46E89) and vino profundo (#853E55) clinic accents, warm cream tones.
Composition: Centered, soft focus background, attentive calm mood.
Suffixes: warm editorial photography, 8k, gentle warm tones --ar 16:10 --v 6.0
Negative Prompt: nudity, exposed body, text, watermark.
```

### 11. Diabetes Gestacional (`public/images/diseases/diabetes-gestacional.jpg`)
```text
Contexto clínico: Diabetes Gestacional.
Warm editorial photo of a pregnant woman at home checking a small glucose monitor device, calm focused expression, bright kitchen setting with a glass of water nearby.
Color Palette: Rosa-mauve (#C46E89) accent, warm cream tones.
Composition: Centered, soft focus background, generous negative space.
Suffixes: warm editorial photography, 8k, gentle warm tones --ar 16:10 --v 6.0
Negative Prompt: text, watermark.
```

### 12. Amenaza de Parto Pretérmino (`public/images/diseases/amenaza-de-parto-pretermino.jpg`)
```text
Contexto clínico: Amenaza de Parto Pretérmino.
Warm editorial photo of a pregnant woman sitting upright on a hospital bed, one hand pressed gently to her lower belly with a visible wince of concern, nurse nearby checking a monitor, bright hospital room, calm but attentive mood.
Color Palette: Rosa-mauve (#C46E89) and vino profundo (#853E55) accents, clean hospital white.
Composition: Centered, soft focus background, generous negative space.
Suffixes: warm editorial photography, 8k, gentle warm tones --ar 16:10 --v 6.0
Negative Prompt: distress, blood, text, watermark.
```

---

## 🏥 SECCIÓN 2: PROMPTS PARA SERVICIOS

### 1. Check Up Ginecológico (`public/images/services/check-up-ginecologico.jpg`)
```text
Contexto clínico: Check Up Ginecológico.
Warm editorial photo of a female doctor reviewing a checklist with a seated patient in a bright, welcoming consultation room, both smiling calmly, professional attire.
Color Palette: Rosa-mauve (#C46E89) accent, warm cream walls.
Composition: Centered, soft focus background, generous negative space.
Suffixes: warm editorial photography, 8k, gentle warm tones --ar 16:10 --v 6.0
Negative Prompt: dark lighting, text, watermark.
```

### 2. Toma de Papanicolaou (`public/images/services/toma-de-papanicolaou.jpg`)
```text
Contexto clínico: Toma de Papanicolaou.
Warm editorial photo of a doctor's gloved hands preparing a labeled sample slide beside a clean exam chair, calm professional mood, bright clinic room, no patient present.
Color Palette: Rosa-mauve (#C46E89) accent, clean white clinical surfaces.
Composition: Centered still life, generous negative space.
Suffixes: warm editorial photography, 8k, gentle warm tones --ar 16:10 --v 6.0
Negative Prompt: exposed body, text, watermark.
```

### 3. Paquete de Honorarios de Atención Obstétrica (`public/images/services/paquete-de-honorarios-de-atencion-obstetrica.jpg`)
```text
Contexto clínico: Paquete de Honorarios de Atención Obstétrica.
Warm editorial photo of a newborn's tiny hand wrapped in a soft blanket held gently by a parent moments after delivery, bright warm hospital room, tender calm mood, no surgical content shown.
Color Palette: Rosa-mauve (#C46E89) blanket accent, warm natural light.
Composition: Centered close-up, generous negative space, tender mood.
Suffixes: warm editorial photography, 8k, gentle warm tones --ar 16:10 --v 6.0
Negative Prompt: blood, gore, surgical content, text, watermark.
```

### 4. Asesoría en Planificación Familiar (`public/images/services/asesoria-en-planificacion-familiar.jpg`)
```text
Contexto clínico: Asesoría en Planificación Familiar.
Warm editorial photo of a female doctor showing a small display of contraceptive method options on a tray to a seated patient, both engaged in calm conversation, bright consultation room.
Color Palette: Rosa-mauve (#C46E89) and vino profundo (#853E55) accents, warm cream walls.
Composition: Centered, soft focus background, calm professional mood.
Suffixes: warm editorial photography, 8k, gentle warm tones --ar 16:10 --v 6.0
Negative Prompt: nudity, exposed body, text, watermark.
```

### 5. Control Prenatal (`public/images/services/control-prenatal.jpg`)
```text
Contexto clínico: Control Prenatal.
Warm editorial photo of a pregnant woman and her doctor smiling together while reviewing a prenatal growth chart in a bright consultation room, tender supportive mood.
Color Palette: Rosa-mauve (#C46E89) accent, warm cream tones.
Composition: Centered, soft focus background, generous negative space.
Suffixes: warm editorial photography, 8k, gentle warm tones --ar 16:10 --v 6.0
Negative Prompt: text legible on chart, watermark.
```

### 6. Colocación de DIU (`public/images/services/colocacion-de-diu.jpg`)
```text
Contexto clínico: Colocación de DIU.
Warm editorial photo of a doctor's gloved hands organizing a sterile IUD insertion kit on a clean tray beside an exam chair, professional and reassuring, no body parts shown.
Color Palette: Rosa-mauve (#C46E89) accent, clean white clinical surfaces.
Composition: Centered still life, generous negative space.
Suffixes: warm editorial photography, 8k, gentle warm tones --ar 16:10 --v 6.0
Negative Prompt: exposed body, text, watermark.
```

### 7. Retiro de DIU (`public/images/services/retiro-de-diu.jpg`)
```text
Contexto clínico: Retiro de DIU.
Warm editorial photo of a doctor reassuring a seated patient with a calm smile in a bright consultation room, both fully clothed, relaxed professional mood.
Color Palette: Rosa-mauve (#C46E89) accent, warm cream walls.
Composition: Centered, soft focus background, generous negative space.
Suffixes: warm editorial photography, 8k, gentle warm tones --ar 16:10 --v 6.0
Negative Prompt: exposed body, text, watermark.
```

### 8. Colocación de Implante Subdérmico Anticonceptivo (`public/images/services/colocacion-de-implante-subdermico-anticonceptivo.jpg`)
```text
Contexto clínico: Colocación de Implante Subdérmico Anticonceptivo.
Warm editorial photo of a doctor's gloved hands holding a subdermal contraceptive implant applicator beside a clean exam table, professional and reassuring, no body parts shown.
Color Palette: Rosa-mauve (#C46E89) accent, clean white clinical surfaces.
Composition: Centered still life, generous negative space.
Suffixes: warm editorial photography, 8k, gentle warm tones --ar 16:10 --v 6.0
Negative Prompt: exposed body, text, watermark.
```

### 9. Colposcopia (`public/images/services/colposcopia.jpg`)
```text
Contexto clínico: Colposcopia.
Warm editorial photo of a doctor adjusting the focus dial of a modern colposcope positioned beside a clean exam chair in a bright clinic room, mid-preparation, no patient present.
Color Palette: Rosa-mauve (#C46E89) device accent, clean white clinical surfaces.
Composition: Centered, doctor and device in frame, generous negative space.
Suffixes: warm editorial photography, 8k, gentle warm tones --ar 16:10 --v 6.0
Negative Prompt: exposed body, text, watermark.
```

### 10. Biopsia de Cérvix (`public/images/services/biopsia-de-cervix.jpg`)
```text
Contexto clínico: Biopsia de Cérvix.
Warm editorial photo of a doctor's gloved hands carefully placing a tissue sample into a labeled sterile container on a clean tray, professional and reassuring, no body parts shown.
Color Palette: Rosa-mauve (#C46E89) accent, clean white clinical surfaces.
Composition: Centered still life, generous negative space.
Suffixes: warm editorial photography, 8k, gentle warm tones --ar 16:10 --v 6.0
Negative Prompt: blood, exposed body, text, watermark.
```

### 11. Ultrasonido Ginecológico (`public/images/services/ultrasonido-ginecologico.jpg`)
```text
Contexto clínico: Ultrasonido Ginecológico (certificación propia de la doctora).
Warm editorial photo of a doctor's hand on an ultrasound machine control panel, screen showing a soft abstract glow pattern (non-diagnostic, stylized), bright clinic room, calm professional mood.
Color Palette: Rosa-mauve (#C46E89) screen glow, clean white clinical surfaces.
Composition: Centered, shallow depth of field, calm professional mood.
Suffixes: warm editorial photography, 8k, gentle warm tones --ar 16:10 --v 6.0
Negative Prompt: real diagnostic imagery, exposed body, text, watermark.
```

### 12. Ultrasonido Obstétrico (`public/images/services/ultrasonido-obstetrico.jpg`)
```text
Contexto clínico: Ultrasonido Obstétrico.
Warm editorial photo of a pregnant woman's hands resting on her belly over clothing, doctor holding an ultrasound probe nearby, both smiling softly, bright clinic room.
Color Palette: Rosa-mauve (#C46E89) accent, warm natural light.
Composition: Centered, soft focus background, tender calm mood.
Suffixes: warm editorial photography, 8k, gentle warm tones --ar 16:10 --v 6.0
Negative Prompt: nudity, exposed body, text, watermark.
```

### 13. Atención del Parto (`public/images/services/atencion-del-parto.jpg`)
```text
Contexto clínico: Atención del Parto.
Warm editorial photo of a doctor holding the hand of a laboring woman reclined in a hospital bed, reassuring supportive gesture, her face showing focused effort, soft natural light, bright birthing room.
Color Palette: Rosa-mauve (#C46E89) and vino profundo (#853E55) soft decor accents, warm natural light.
Composition: Centered, doctor and patient in frame, generous negative space.
Suffixes: warm editorial photography, 8k, gentle warm tones --ar 16:10 --v 6.0
Negative Prompt: distress, blood, exposed body, text, watermark.
```

### 14. Cesárea (`public/images/services/cesarea.jpg`)
```text
Contexto clínico: Cesárea.
Warm editorial photo of a surgical team in clean scrubs actively positioned around the operating table moments before the procedure begins, bright modern operating room, calm professional atmosphere, no graphic surgical content visible.
Color Palette: Rosa-mauve (#C46E89) and vino profundo (#853E55) scrubs accent, clean white/steel surgical room tones.
Composition: Centered, mid shot of the team at work, generous negative space.
Suffixes: warm editorial photography, 8k, gentle warm tones --ar 16:10 --v 6.0
Negative Prompt: blood, gore, exposed body, text, watermark.
```

---

## 🔎 SECCIÓN 3: PROMPTS PARA SÍNTOMAS

### 1. Incremento en la Cantidad Menstrual (`public/images/symptoms/incremento-cantidad-menstrual.jpg`)
```text
Contexto clínico: Incremento en la Cantidad Menstrual (Hipermenorrea).
Warm editorial photo of a woman sitting on the edge of her bed holding a hot water bottle to her lower abdomen, visibly fatigued expression, an open bag of feminine hygiene products visible nearby on the nightstand suggesting the heavy-flow context without showing blood.
Color Palette: Rosa-mauve (#C46E89) accent, warm cream tones.
Composition: Centered, woman and nightstand items both in frame, generous negative space.
Suffixes: warm editorial photography, 8k, gentle warm tones --ar 16:10 --v 6.0
Negative Prompt: blood, text, watermark.
```

### 2. Disminución en la Cantidad Menstrual (`public/images/symptoms/disminucion-cantidad-menstrual.jpg`)
```text
Contexto clínico: Disminución en la Cantidad Menstrual (Hipomenorrea).
Warm editorial photo of a woman looking thoughtfully at a wall calendar with mostly blank marked days, calm reflective mood, soft natural light.
Color Palette: Rosa-mauve (#C46E89) accent, warm cream tones.
Composition: Centered, soft focus background, generous negative space.
Suffixes: warm editorial photography, 8k, gentle warm tones --ar 16:10 --v 6.0
Negative Prompt: legible text, watermark.
```

### 3. Secreción Vaginal Anormal (`public/images/symptoms/secrecion-vaginal-anormal.jpg`)
```text
Contexto clínico: Secreción Vaginal Anormal.
Warm editorial photo of a woman standing just outside a bright bathroom doorway, one hand pressed gently to her lower abdomen, concerned but calm expression, soft morning light — the bathroom setting and her gesture suggest the symptom through context and reaction, without depicting it literally.
Color Palette: Rosa-mauve (#C46E89) accent, clean bathroom white in background.
Composition: Centered, bathroom doorway visible behind her, generous negative space.
Suffixes: warm editorial photography, 8k, gentle warm tones --ar 16:10 --v 6.0
Negative Prompt: exposed body, text, watermark.
```

### 4. Dolor en Abdomen Inferior (`public/images/symptoms/dolor-abdomen-inferior.jpg`)
```text
Contexto clínico: Dolor en Abdomen Inferior (Dolor Pélvico).
Warm editorial photo of a woman sitting with both hands pressed on her lower abdomen, visible discomfort expression, slightly hunched posture, soft indoor light.
Color Palette: Rosa-mauve (#C46E89) accent, warm cream tones.
Composition: Centered, soft focus background, generous negative space.
Suffixes: warm editorial photography, 8k, gentle warm tones --ar 16:10 --v 6.0
Negative Prompt: exposed body, text, watermark.
```

### 5. Verrugas Vulvares (`public/images/symptoms/verrugas-vulvares.jpg`)
```text
Contexto clínico: Verrugas Vulvares.
Warm editorial photo of a woman sitting calmly in a bright consultation room waiting area, slightly concerned but composed expression, fully clothed, suggesting she is there for a sensitive concern without depicting it literally.
Color Palette: Rosa-mauve (#C46E89) accent, warm cream walls.
Composition: Centered, soft focus background, generous negative space.
Suffixes: warm editorial photography, 8k, gentle warm tones --ar 16:10 --v 6.0
Negative Prompt: nudity, exposed body, text, watermark.
```

### 6. Úlceras Vulvares (`public/images/symptoms/ulceras-vulvares.jpg`)
```text
Contexto clínico: Úlceras Vulvares.
Warm editorial photo of a woman sitting on the edge of her bed with a visible wince of discomfort, one hand resting near her lower abdomen over clothing, soft indoor light, suggesting localized discomfort without literal depiction.
Color Palette: Rosa-mauve (#C46E89) accent, warm cream tones.
Composition: Centered, soft focus background, generous negative space.
Suffixes: warm editorial photography, 8k, gentle warm tones --ar 16:10 --v 6.0
Negative Prompt: nudity, exposed body, text, watermark.
```

### 7. Nodulación Dolorosa Vaginal (`public/images/symptoms/nodulacion-dolorosa-vaginal.jpg`)
```text
Contexto clínico: Nodulación Dolorosa Vaginal.
Warm editorial photo of a woman sitting carefully on the edge of a chair, visible discomfort expression, shifting her weight gingerly, soft indoor light, suggesting localized pain without literal depiction.
Color Palette: Rosa-mauve (#C46E89) accent, warm cream tones.
Composition: Centered, soft focus background, generous negative space.
Suffixes: warm editorial photography, 8k, gentle warm tones --ar 16:10 --v 6.0
Negative Prompt: exposed body, text, watermark.
```

### 8. Salida de Líquido por las Mamas (`public/images/symptoms/salida-de-liquido-por-las-mamas.jpg`)
```text
Contexto clínico: Salida de Líquido por las Mamas (Galactorrea).
Warm editorial photo of a woman wearing a soft comfortable sweater, hand resting gently near her upper chest over clothing with a thoughtful, slightly concerned expression, soft indoor light.
Color Palette: Rosa-mauve (#C46E89) sweater accent, warm cream tones.
Composition: Centered, soft focus background, generous negative space.
Suffixes: warm editorial photography, 8k, gentle warm tones --ar 16:10 --v 6.0
Negative Prompt: nudity, exposed body, text, watermark.
```

### 9. Nodulación de Mama (`public/images/symptoms/nodulacion-de-mama.jpg`)
```text
Contexto clínico: Nodulación de Mama (Bulto Mamario).
Warm editorial photo of a woman wearing a soft comfortable sweater, hand resting against her upper chest over clothing with a visible look of concern, soft indoor light.
Color Palette: Rosa-mauve (#C46E89) sweater accent, warm cream tones.
Composition: Centered, soft focus background, generous negative space.
Suffixes: warm editorial photography, 8k, gentle warm tones --ar 16:10 --v 6.0
Negative Prompt: nudity, exposed body, text, watermark.
```

### 10. Dolor Menstrual Intenso (`public/images/symptoms/dolor-menstrual-intenso.jpg`)
```text
Contexto clínico: Dolor Menstrual Intenso (Dismenorrea).
Warm editorial photo of a woman curled up on a sofa pressing a warm compress firmly to her lower abdomen, visible grimace of cramping pain, cozy soft light.
Color Palette: Rosa-mauve (#C46E89) compress/blanket accent, warm cream tones.
Composition: Centered, soft focus background, generous negative space.
Suffixes: warm editorial photography, 8k, gentle warm tones --ar 16:10 --v 6.0
Negative Prompt: exposed body, text, watermark.
```
