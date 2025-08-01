/**
 * Datos de las preguntas de trivia para todos los sistemas del cuerpo humano
 * Cada sistema contiene 15 preguntas con opciones múltiples y explicaciones
 */

export type BodySystem = 'skeletal' | 'circulatory' | 'respiratory' | 'digestive' | 'nervous' | 'muscular';

export interface Question {
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  image: string;
}

export const triviaData: Record<BodySystem, Question[]> = {
  skeletal: [
    {
      question: "¿Cuántos huesos tiene aproximadamente un adulto humano?",
      options: ["150 huesos", "206 huesos", "300 huesos"],
      correctAnswer: "206 huesos",
      explanation: "Un adulto humano tiene aproximadamente 206 huesos. Los bebés nacen con cerca de 270 huesos, pero muchos se fusionan durante el crecimiento.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/89d76fd5-8aa5-4eec-a8e3-ce3fe74cd5c3.jpg"
    },
    {
      question: "¿Cuál es el hueso más largo del cuerpo humano?",
      options: ["Húmero", "Fémur", "Tibia"],
      correctAnswer: "Fémur",
      explanation: "El fémur (hueso del muslo) es el hueso más largo y fuerte del cuerpo humano, extendiéndose desde la cadera hasta la rodilla.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/800673b9-4aa6-41cf-bc2b-01d7812f93bc.jpg"
    },
    {
      question: "¿Qué tipo de articulación permite el mayor rango de movimiento?",
      options: ["Articulación en bisagra", "Articulación esférica", "Articulación pivote"],
      correctAnswer: "Articulación esférica",
      explanation: "Las articulaciones esféricas, como la del hombro y la cadera, permiten movimiento en todas las direcciones, ofreciendo el mayor rango de movimiento.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/52c0c8b1-f6ec-40e7-971d-3b6dccc63570.jpg"
    },
    {
      question: "¿Cuál es la función principal de la médula ósea roja?",
      options: ["Almacenar calcio", "Producir células sanguíneas", "Lubricar articulaciones"],
      correctAnswer: "Producir células sanguíneas",
      explanation: "La médula ósea roja es responsable de la hematopoyesis, el proceso de producción de células sanguíneas (glóbulos rojos, blancos y plaquetas).",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/f4b54d0b-8c34-40c6-a1f8-df2dfe803381.jpg"
    },
    {
      question: "¿Cuántas vértebras componen la columna vertebral de un adulto?",
      options: ["26 vértebras", "33 vértebras", "24 vértebras"],
      correctAnswer: "26 vértebras",
      explanation: "La columna vertebral adulta tiene 26 vértebras: 7 cervicales, 12 torácicas, 5 lumbares, 1 sacro (fusionado) y 1 cóccix (fusionado).",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/5c401e61-8084-4ce5-8905-2b49eedec430.jpg"
    },
    {
      question: "¿Qué mineral es esencial para la fortaleza de los huesos?",
      options: ["Hierro", "Calcio", "Magnesio"],
      correctAnswer: "Calcio",
      explanation: "El calcio es el mineral más importante para la fortaleza ósea, representando aproximadamente el 99% del calcio corporal almacenado en huesos y dientes.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/91c7759a-c587-4ab3-ab22-88f1925170c9.jpg"
    },
    {
      question: "¿Cuál es el hueso más pequeño del cuerpo humano?",
      options: ["Estribo", "Martillo", "Yunque"],
      correctAnswer: "Estribo",
      explanation: "El estribo, ubicado en el oído medio, es el hueso más pequeño del cuerpo humano, midiendo aproximadamente 2-3 milímetros de longitud.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/7ddd1446-533b-4bc6-bbf4-dff0dbfa3a6b.jpg"
    },
    {
      question: "¿Qué células son responsables de la formación de hueso nuevo?",
      options: ["Osteoclastos", "Osteoblastos", "Osteocitos"],
      correctAnswer: "Osteoblastos",
      explanation: "Los osteoblastos son células especializadas responsables de la síntesis y mineralización de la matriz ósea, formando hueso nuevo.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/8867bdce-6f56-45bb-b552-b85d75483c7b.jpg"
    },
    {
      question: "¿Cuántas costillas tiene normalmente un ser humano?",
      options: ["20 costillas", "24 costillas", "28 costillas"],
      correctAnswer: "24 costillas",
      explanation: "Los humanos normalmente tienen 24 costillas (12 pares): 7 pares verdaderas, 3 pares falsas y 2 pares flotantes.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/3160e51b-1189-4ea2-bcfb-72d883b63df1.jpg"
    },
    {
      question: "¿Qué tipo de tejido conecta los huesos entre sí en las articulaciones?",
      options: ["Tendones", "Ligamentos", "Cartílago"],
      correctAnswer: "Ligamentos",
      explanation: "Los ligamentos son tejidos conectivos fibrosos que unen hueso con hueso, proporcionando estabilidad a las articulaciones.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/8a0d32d4-8b42-4ac3-8f9b-840259be205d.jpg"
    },
    {
      question: "¿Cuál es el nombre del proceso de crecimiento de los huesos largos?",
      options: ["Osificación endocondral", "Osificación intramembranosa", "Remodelación ósea"],
      correctAnswer: "Osificación endocondral",
      explanation: "La osificación endocondral es el proceso por el cual los huesos largos se desarrollan a partir de un molde de cartílago durante el crecimiento.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/0eb8b8ab-abc9-4c33-a709-c563e4a73043.jpg"
    },
    {
      question: "¿Qué estructura protege la médula espinal dentro de las vértebras?",
      options: ["Disco intervertebral", "Canal vertebral", "Proceso espinoso"],
      correctAnswer: "Canal vertebral",
      explanation: "El canal vertebral es el espacio hueco dentro de las vértebras apiladas que protege y aloja la médula espinal.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/4467e8cd-d09e-4348-a9ac-feda8e6df486.jpg"
    },
    {
      question: "¿Cuántos huesos forman el cráneo humano?",
      options: ["18 huesos", "22 huesos", "26 huesos"],
      correctAnswer: "22 huesos",
      explanation: "El cráneo humano está formado por 22 huesos: 8 huesos craneales que protegen el cerebro y 14 huesos faciales.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/082eb942-54ab-4d6c-9f25-b2d1ad89ec85.jpg"
    },
    {
      question: "¿Qué hormona regula principalmente el metabolismo del calcio en los huesos?",
      options: ["Insulina", "Hormona paratiroidea", "Tiroxina"],
      correctAnswer: "Hormona paratiroidea",
      explanation: "La hormona paratiroidea (PTH) regula los niveles de calcio en sangre controlando la absorción y liberación de calcio de los huesos.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/b256a4f0-ac37-4f3e-b7f1-f3296254ba31.jpg"
    },
    {
      question: "¿Cuál es la enfermedad ósea más común en adultos mayores?",
      options: ["Artritis", "Osteoporosis", "Osteomalacia"],
      correctAnswer: "Osteoporosis",
      explanation: "La osteoporosis es una enfermedad que debilita los huesos, haciéndolos más frágiles y propensos a fracturas, especialmente común en adultos mayores.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/f2b60ff2-48cf-4823-bdfe-2a25504593d4.jpg"
    }
  ],

  circulatory: [
    {
      question: "¿Cuántas cámaras tiene el corazón humano?",
      options: ["2 cámaras", "4 cámaras", "6 cámaras"],
      correctAnswer: "4 cámaras",
      explanation: "El corazón humano tiene 4 cámaras: 2 aurículas (derecha e izquierda) y 2 ventrículos (derecho e izquierdo).",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/b760a1ec-d4f6-4e82-9cfb-2aa47d2b59bf.jpg"
    },
    {
      question: "¿Qué vaso sanguíneo lleva sangre oxigenada desde el corazón al resto del cuerpo?",
      options: ["Vena cava", "Arteria pulmonar", "Aorta"],
      correctAnswer: "Aorta",
      explanation: "La aorta es la arteria más grande del cuerpo y transporta sangre rica en oxígeno desde el ventrículo izquierdo hacia todos los órganos.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/cb20c72f-62e3-4955-bcab-6744be7adb72.jpg"
    },
    {
      question: "¿Cuál es la presión arterial normal en un adulto sano?",
      options: ["90/60 mmHg", "120/80 mmHg", "140/90 mmHg"],
      correctAnswer: "120/80 mmHg",
      explanation: "La presión arterial normal es aproximadamente 120/80 mmHg, donde 120 es la presión sistólica y 80 la diastólica.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/bc84bc84-f0df-494d-8089-282ae7e55046.jpg"
    },
    {
      question: "¿Qué componente sanguíneo es responsable de la coagulación?",
      options: ["Glóbulos rojos", "Glóbulos blancos", "Plaquetas"],
      correctAnswer: "Plaquetas",
      explanation: "Las plaquetas son fragmentos celulares que se agregan para formar coágulos y detener el sangrado cuando hay una lesión vascular.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/d8c7f4e0-44f5-4cee-994e-de96b9deaf6d.jpg"
    },
    {
      question: "¿Aproximadamente cuántos litros de sangre tiene un adulto promedio?",
      options: ["3-4 litros", "5-6 litros", "8-9 litros"],
      correctAnswer: "5-6 litros",
      explanation: "Un adulto promedio tiene aproximadamente 5-6 litros de sangre, lo que representa cerca del 7-8% del peso corporal.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/51e7f6d0-9df5-4903-ad66-665e3de8e5bf.jpg"
    },
    {
      question: "¿Cuál es la función principal de los glóbulos rojos?",
      options: ["Combatir infecciones", "Transportar oxígeno", "Coagular la sangre"],
      correctAnswer: "Transportar oxígeno",
      explanation: "Los glóbulos rojos contienen hemoglobina, que se une al oxígeno en los pulmones y lo transporta a todos los tejidos del cuerpo.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/60c5bac9-dede-42ab-a87e-660109d48911.jpg"
    },
    {
      question: "¿Cuántas veces late el corazón aproximadamente por minuto en reposo?",
      options: ["40-50 latidos", "60-100 latidos", "120-140 latidos"],
      correctAnswer: "60-100 latidos",
      explanation: "La frecuencia cardíaca normal en reposo para adultos es de 60-100 latidos por minuto, aunque puede variar según la condición física.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/b3513f73-662d-4a89-8d4c-bb802d26ecd0.jpg"
    },
    {
      question: "¿Qué válvula separa el ventrículo izquierdo de la aorta?",
      options: ["Válvula mitral", "Válvula aórtica", "Válvula tricúspide"],
      correctAnswer: "Válvula aórtica",
      explanation: "La válvula aórtica se encuentra entre el ventrículo izquierdo y la aorta, impidiendo el reflujo de sangre hacia el corazón.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/0c8efc98-3519-4b63-9d8b-d1075e5b0bb6.jpg"
    },
    {
      question: "¿Cuál es el grupo sanguíneo considerado donante universal?",
      options: ["Tipo A", "Tipo B", "Tipo O"],
      correctAnswer: "Tipo O",
      explanation: "Las personas con sangre tipo O negativo son donantes universales porque sus glóbulos rojos no tienen antígenos A, B, o Rh.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/469e999d-b5c6-4566-946e-180151d3be08.jpg"
    },
    {
      question: "¿Qué parte del sistema circulatorio intercambia nutrientes y desechos con los tejidos?",
      options: ["Arterias", "Venas", "Capilares"],
      correctAnswer: "Capilares",
      explanation: "Los capilares son los vasos sanguíneos más pequeños donde ocurre el intercambio de oxígeno, nutrientes y desechos entre la sangre y los tejidos.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/39a07a75-f4ee-434a-9b09-5e77d1834b98.jpg"
    },
    {
      question: "¿Cuál es la arteria coronaria principal que irriga el corazón?",
      options: ["Arteria coronaria izquierda", "Arteria coronaria derecha", "Arteria circunfleja"],
      correctAnswer: "Arteria coronaria izquierda",
      explanation: "La arteria coronaria izquierda es la principal arteria que suministra sangre oxigenada al músculo cardíaco del ventrículo izquierdo.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/895a466e-8dd8-44cf-83c9-14379e3e7e59.jpg"
    },
    {
      question: "¿Qué proteína transporta oxígeno en los glóbulos rojos?",
      options: ["Albúmina", "Hemoglobina", "Fibrinógeno"],
      correctAnswer: "Hemoglobina",
      explanation: "La hemoglobina es una proteína rica en hierro que se encuentra en los glóbulos rojos y es responsable de transportar oxígeno y dióxido de carbono.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/1b3f665f-256e-4aef-9f50-4bb1eb69c749.jpg"
    },
    {
      question: "¿Cuántos glóbulos rojos se producen aproximadamente por segundo?",
      options: ["1 millón", "2.4 millones", "5 millones"],
      correctAnswer: "2.4 millones",
      explanation: "La médula ósea produce aproximadamente 2.4 millones de glóbulos rojos por segundo para reemplazar los que se destruyen naturalmente.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/5d631d71-4140-4144-ad42-0c1d8e326ae8.jpg"
    },
    {
      question: "¿Qué sucede durante la sístole cardíaca?",
      options: ["El corazón se relaja", "El corazón se contrae", "Las válvulas se abren"],
      correctAnswer: "El corazón se contrae",
      explanation: "Durante la sístole, los ventrículos se contraen bombeando sangre hacia las arterias pulmonar y aorta.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/345cfb84-bec3-49d2-aa36-77f630cc48a6.jpg"
    },
    {
      question: "¿Cuál es la función del sistema linfático en relación con la circulación?",
      options: ["Transportar hormonas", "Drenar fluidos y combatir infecciones", "Regular la presión arterial"],
      correctAnswer: "Drenar fluidos y combatir infecciones",
      explanation: "El sistema linfático drena el exceso de fluido de los tejidos de vuelta al torrente sanguíneo y ayuda en la defensa inmunológica.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/19df4768-07cd-44bb-bb4f-fa209ba49926.jpg"
    }
  ],

  respiratory: [
    {
      question: "¿Cuántos lóbulos tiene el pulmón derecho?",
      options: ["2 lóbulos", "3 lóbulos", "4 lóbulos"],
      correctAnswer: "3 lóbulos",
      explanation: "El pulmón derecho tiene 3 lóbulos (superior, medio e inferior), mientras que el pulmón izquierdo tiene solo 2 lóbulos.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/b54f027d-9002-4305-8f64-3a4e482188f6.jpg"
    },
    {
      question: "¿Cuál es la función principal de los alvéolos pulmonares?",
      options: ["Filtrar el aire", "Intercambio gaseoso", "Producir mucosidad"],
      correctAnswer: "Intercambio gaseoso",
      explanation: "Los alvéolos son pequeños sacos de aire donde ocurre el intercambio de oxígeno y dióxido de carbono entre el aire y la sangre.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/030c1c50-4d05-491d-bae5-c413c021f7f6.jpg"
    },
    {
      question: "¿Qué músculo es el principal responsable de la respiración?",
      options: ["Intercostales", "Diafragma", "Pectorales"],
      correctAnswer: "Diafragma",
      explanation: "El diafragma es el músculo principal de la respiración. Al contraerse, aumenta el volumen torácico permitiendo que los pulmones se expandan.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/526e4a19-f545-46a2-805a-4dc38dbaddb6.jpg"
    },
    {
      question: "¿Aproximadamente cuántos alvéolos tienen ambos pulmones combinados?",
      options: ["50 millones", "300 millones", "600 millones"],
      correctAnswer: "300 millones",
      explanation: "Los pulmones humanos contienen aproximadamente 300-500 millones de alvéolos, proporcionando una enorme superficie para el intercambio gaseoso.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/30bb58ea-68d1-4155-b9f9-4dba89945772.jpg"
    },
    {
      question: "¿Cuál es la capacidad pulmonar total promedio de un adulto?",
      options: ["3 litros", "6 litros", "9 litros"],
      correctAnswer: "6 litros",
      explanation: "La capacidad pulmonar total promedio de un adulto es de aproximadamente 6 litros, aunque puede variar según la edad, sexo y condición física.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/974f529f-c41e-473c-ad7b-b7428b9bfde4.jpg"
    },
    {
      question: "¿Qué estructura protege las vías respiratorias durante la deglución?",
      options: ["Tráquea", "Epiglotis", "Laringe"],
      correctAnswer: "Epiglotis",
      explanation: "La epiglotis es una estructura cartilaginosa que se cierra sobre la laringe durante la deglución, impidiendo que los alimentos entren en las vías respiratorias.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/2b2abee5-b0ca-46b7-8080-93d61762fa60.jpg"
    },
    {
      question: "¿Cuántas respiraciones por minuto hace un adulto en reposo?",
      options: ["8-12 respiraciones", "12-20 respiraciones", "25-30 respiraciones"],
      correctAnswer: "12-20 respiraciones",
      explanation: "La frecuencia respiratoria normal en reposo para adultos es de 12-20 respiraciones por minuto.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/a2895d7a-da6a-4e14-b38e-2e35e87a1e91.jpg"
    },
    {
      question: "¿Qué gas se elimina principalmente durante la expiración?",
      options: ["Oxígeno", "Nitrógeno", "Dióxido de carbono"],
      correctAnswer: "Dióxido de carbono",
      explanation: "Durante la expiración se elimina principalmente dióxido de carbono, que es un producto de desecho del metabolismo celular.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/4e855286-8219-4a2d-8181-81ae8e6cc27d.jpg"
    },
    {
      question: "¿Cuál es la función de los cilios en las vías respiratorias?",
      options: ["Absorber oxígeno", "Eliminar partículas", "Producir sonidos"],
      correctAnswer: "Eliminar partículas",
      explanation: "Los cilios son estructuras similares a pelos que se mueven coordinadamente para eliminar mucosidad y partículas extrañas de las vías respiratorias.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/daf65b32-3e73-4488-838c-939ba596441e.jpg"
    },
    {
      question: "¿En qué parte de las vías respiratorias se localizan las cuerdas vocales?",
      options: ["Faringe", "Laringe", "Tráquea"],
      correctAnswer: "Laringe",
      explanation: "Las cuerdas vocales se encuentran en la laringe. Su vibración cuando pasa el aire produce los sonidos para el habla.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/f685764b-be2d-4cff-9313-b90e85a3bac1.jpg"
    },
    {
      question: "¿Cuál es el nombre del proceso por el cual el oxígeno pasa de los alvéolos a la sangre?",
      options: ["Difusión", "Ósmosis", "Transporte activo"],
      correctAnswer: "Difusión",
      explanation: "La difusión es el proceso pasivo por el cual el oxígeno pasa de los alvéolos (mayor concentración) a la sangre (menor concentración).",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/390fecb3-6c98-4293-b09b-7837f82ffd07.jpg"
    },
    {
      question: "¿Qué células producen el surfactante pulmonar?",
      options: ["Neumocitos tipo I", "Neumocitos tipo II", "Macrófagos alveolares"],
      correctAnswer: "Neumocitos tipo II",
      explanation: "Los neumocitos tipo II producen surfactante, una sustancia que reduce la tensión superficial en los alvéolos y evita su colapso.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/e629175c-7fdd-42f3-b188-6b67ac305f1f.jpg"
    },
    {
      question: "¿Cuántos segmentos broncopulmonares hay en total en ambos pulmones?",
      options: ["18 segmentos", "20 segmentos", "22 segmentos"],
      correctAnswer: "20 segmentos",
      explanation: "Los pulmones tienen un total de 20 segmentos broncopulmonares: 10 en el pulmón derecho y 10 en el izquierdo.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/39b5b732-f6cf-42e8-81b8-be9fc13fa32a.jpg"
    },
    {
      question: "¿Qué sucede con el diafragma durante la inspiración?",
      options: ["Se eleva", "Se aplana", "Se relaja completamente"],
      correctAnswer: "Se aplana",
      explanation: "Durante la inspiración, el diafragma se contrae y se aplana, aumentando el volumen de la caja torácica y creando presión negativa que permite la entrada de aire.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/d25f015b-203c-4f8f-a3ae-ae21cab578ab.jpg"
    },
    {
      question: "¿Cuál es el principal centro de control respiratorio en el cerebro?",
      options: ["Cerebelo", "Bulbo raquídeo", "Hipotálamo"],
      correctAnswer: "Bulbo raquídeo",
      explanation: "El bulbo raquídeo contiene el centro respiratorio que controla automáticamente la frecuencia y profundidad de la respiración.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/6913e306-bddd-4556-adae-773d48c9d461.jpg"
    }
  ],

  digestive: [
    {
      question: "¿Cuál es la longitud aproximada del intestino delgado?",
      options: ["3 metros", "6 metros", "10 metros"],
      correctAnswer: "6 metros",
      explanation: "El intestino delgado mide aproximadamente 6 metros de longitud y es donde ocurre la mayor parte de la digestión y absorción de nutrientes.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/e2521ea9-8e38-406e-a27b-6408ec32de8f.jpg"
    },
    {
      question: "¿Qué órgano produce la bilis?",
      options: ["Páncreas", "Hígado", "Vesícula biliar"],
      correctAnswer: "Hígado",
      explanation: "El hígado produce la bilis, que se almacena en la vesícula biliar y ayuda en la digestión y absorción de las grasas.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/6c5c0c37-c6ab-48c7-b799-d89feee7b511.jpg"
    },
    {
      question: "¿Cuántos dientes tiene un adulto con dentición completa?",
      options: ["28 dientes", "32 dientes", "36 dientes"],
      correctAnswer: "32 dientes",
      explanation: "Un adulto con dentición completa tiene 32 dientes: 8 incisivos, 4 caninos, 8 premolares y 12 molares (incluyendo las muelas del juicio).",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/4c03c7c1-7af9-4c7d-a1a4-f05e80935d51.jpg"
    },
    {
      question: "¿En qué parte del estómago se produce principalmente el ácido gástrico?",
      options: ["Antro", "Fundus", "Cuerpo"],
      correctAnswer: "Cuerpo",
      explanation: "El ácido gástrico se produce principalmente en las células parietales ubicadas en el cuerpo y fundus del estómago.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/3b59f906-9f88-4cfa-9cec-77c25cdb491d.jpg"
    },
    {
      question: "¿Cuál es la función principal del intestino grueso?",
      options: ["Digerir proteínas", "Absorber agua", "Producir enzimas"],
      correctAnswer: "Absorber agua",
      explanation: "La función principal del intestino grueso es absorber agua y electrolitos de los residuos alimentarios, formando las heces.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/ddbf456f-749c-4121-8c11-e92f93c72f47.jpg"
    },
    {
      question: "¿Qué enzima del páncreas digiere las grasas?",
      options: ["Amilasa", "Lipasa", "Tripsina"],
      correctAnswer: "Lipasa",
      explanation: "La lipasa pancreática es la enzima principal que digiere las grasas, descomponiéndolas en ácidos grasos y glicerol.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/8f108b08-2e8c-48b3-b3f4-4be0180a4341.jpg"
    },
    {
      question: "¿Cuánto tiempo permanece normalmente el alimento en el estómago?",
      options: ["30 minutos", "2-4 horas", "8-10 horas"],
      correctAnswer: "2-4 horas",
      explanation: "El alimento permanece en el estómago entre 2-4 horas en promedio, dependiendo del tipo y cantidad de comida ingerida.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/d60215dd-a115-449e-a0c1-c16b750a8264.jpg"
    },
    {
      question: "¿Qué estructura conecta la garganta con el estómago?",
      options: ["Tráquea", "Esófago", "Duodeno"],
      correctAnswer: "Esófago",
      explanation: "El esófago es un tubo muscular de aproximadamente 25 cm que conecta la faringe con el estómago, transportando el alimento mediante peristaltismo.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/ab50d92f-5e4e-403d-8883-a3e67e6350ee.jpg"
    },
    {
      question: "¿Cuál es el pH aproximado del ácido gástrico?",
      options: ["pH 1-2", "pH 4-5", "pH 7-8"],
      correctAnswer: "pH 1-2",
      explanation: "El ácido gástrico tiene un pH muy ácido de 1-2, lo que ayuda a activar las enzimas digestivas y eliminar bacterias.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/11e235f9-0835-403e-b312-eca2a34bc464.jpg"
    },
    {
      question: "¿Qué vitamina se produce en el intestino grueso por las bacterias intestinales?",
      options: ["Vitamina C", "Vitamina K", "Vitamina D"],
      correctAnswer: "Vitamina K",
      explanation: "Las bacterias intestinales en el colon producen vitamina K, que es esencial para la coagulación sanguínea.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/d246c278-240c-4dbd-949d-2fd6b1d2edfc.jpg"
    },
    {
      question: "¿Cuántas glándulas salivales principales tiene el ser humano?",
      options: ["4 glándulas", "6 glándulas", "8 glándulas"],
      correctAnswer: "6 glándulas",
      explanation: "El ser humano tiene 6 glándulas salivales principales: 2 parótidas, 2 submandibulares y 2 sublinguales.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/1099331d-cff1-4f6e-879c-fc3c45516959.jpg"
    },
    {
      question: "¿Qué hormona estimula la secreción de ácido gástrico?",
      options: ["Insulina", "Gastrina", "Secretina"],
      correctAnswer: "Gastrina",
      explanation: "La gastrina es una hormona producida en el estómago que estimula la secreción de ácido gástrico y enzimas digestivas.",
      image: "https://sider.ai/autoimage/gastrin hormone"
    },
    {
      question: "¿Cuál es la primera parte del intestino delgado?",
      options: ["Duodeno", "Yeyuno", "Íleon"],
      correctAnswer: "Duodeno",
      explanation: "El duodeno es la primera y más corta porción del intestino delgado, donde se completa gran parte de la digestión química.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/8a4ceeab-d467-44ad-8762-84a32ddd88ea.jpg"
    },
    {
      question: "¿Qué estructura aumenta la superficie de absorción en el intestino delgado?",
      options: ["Válvulas", "Vellosidades", "Pliegues"],
      correctAnswer: "Vellosidades",
      explanation: "Las vellosidades intestinales son proyecciones microscópicas que aumentan enormemente la superficie de absorción del intestino delgado.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/5dcb1427-da87-4572-89a5-409a2f19258d.jpg"
    },
    {
      question: "¿Cuántos litros de saliva produce aproximadamente una persona al día?",
      options: ["0.5-1 litro", "1-1.5 litros", "2-3 litros"],
      correctAnswer: "1-1.5 litros",
      explanation: "Una persona produce aproximadamente 1-1.5 litros de saliva al día, la cual contiene enzimas digestivas y ayuda a lubricar los alimentos.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/c1373704-91fa-4fd9-afed-e37fa6947ecb.jpg"
    }
  ],

  nervous: [
    {
      question: "¿Cuántas neuronas tiene aproximadamente el cerebro humano?",
      options: ["50 mil millones", "86 mil millones", "120 mil millones"],
      correctAnswer: "86 mil millones",
      explanation: "El cerebro humano contiene aproximadamente 86 mil millones de neuronas, conectadas por billones de sinapsis.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/c7ebae8b-6fe7-4ae6-843f-b8aa706859a7.jpg"
    },
    {
      question: "¿Cuál es la parte del cerebro responsable del equilibrio y coordinación?",
      options: ["Cerebro", "Cerebelo", "Tronco encefálico"],
      correctAnswer: "Cerebelo",
      explanation: "El cerebelo, ubicado en la parte posterior del cerebro, es responsable del equilibrio, coordinación motora y control postural.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/542654b5-d73e-4247-9733-73c0fabbfdc0.jpg"
    },
    {
      question: "¿Cuántos pares de nervios craneales existen?",
      options: ["10 pares", "12 pares", "14 pares"],
      correctAnswer: "12 pares",
      explanation: "Existen 12 pares de nervios craneales que conectan el cerebro directamente con diferentes partes de la cabeza y cuello.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/d39d82f6-7833-48b5-9a57-4169d92b3990.jpg"
    },
    {
      question: "¿Qué parte del sistema nervioso controla los reflejos automáticos?",
      options: ["Sistema nervioso central", "Sistema nervioso autónomo", "Médula espinal"],
      correctAnswer: "Médula espinal",
      explanation: "La médula espinal procesa los reflejos automáticos sin necesidad de que la información llegue al cerebro, permitiendo respuestas rápidas.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/2a0ffc40-0391-44f9-9322-b71ef48d0e54.jpg"
    },
    {
      question: "¿Cuál es el neurotransmisor más común en el sistema nervioso?",
      options: ["Dopamina", "Acetilcolina", "Glutamato"],
      correctAnswer: "Glutamato",
      explanation: "El glutamato es el neurotransmisor excitatorio más abundante en el sistema nervioso central y está involucrado en el aprendizaje y la memoria.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/4cc724e0-297c-465d-a91d-d6a35eb438fc.jpg"
    },
    {
      question: "¿Qué lóbulo cerebral es responsable principalmente de la visión?",
      options: ["Lóbulo frontal", "Lóbulo parietal", "Lóbulo occipital"],
      correctAnswer: "Lóbulo occipital",
      explanation: "El lóbulo occipital, ubicado en la parte posterior del cerebro, contiene la corteza visual primaria y procesa la información visual.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/4315225a-0027-4549-acf9-dc77d0e67f58.jpg"
    },
    {
      question: "¿Cuál es la velocidad aproximada de conducción de los impulsos nerviosos?",
      options: ["10 m/s", "120 m/s", "300 m/s"],
      correctAnswer: "120 m/s",
      explanation: "Los impulsos nerviosos en los axones mielinizados pueden viajar a velocidades de hasta 120 metros por segundo.",
      image: "https://sider.ai/autoimage/nerve impulse"
    },
    {
      question: "¿Qué estructura protege el cerebro y la médula espinal?",
      options: ["Duramadre", "Meninges", "Líquido cefalorraquídeo"],
      correctAnswer: "Meninges",
      explanation: "Las meninges son tres capas de membranas (duramadre, aracnoides y piamadre) que protegen el cerebro y la médula espinal.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/195a8e2e-4692-4d30-be22-e6810070efce.jpg"
    },
    {
      question: "¿Qué parte del cerebro regula las funciones vitales como respiración y latido cardíaco?",
      options: ["Corteza cerebral", "Hipotálamo", "Tronco encefálico"],
      correctAnswer: "Tronco encefálico",
      explanation: "El tronco encefálico, especialmente el bulbo raquídeo, controla funciones vitales automáticas como respiración, circulación y deglución.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/babde22e-8db0-41ae-ab59-6e671aae790d.jpg"
    },
    {
      question: "¿Cuántos segmentos tiene la médula espinal?",
      options: ["24 segmentos", "31 segmentos", "33 segmentos"],
      correctAnswer: "31 segmentos",
      explanation: "La médula espinal tiene 31 segmentos que corresponden a los pares de nervios espinales: 8 cervicales, 12 torácicos, 5 lumbares, 5 sacros y 1 coccígeo.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/b17bef66-3251-4731-8a1c-c72135f0730f.jpg"
    },
    {
      question: "¿Qué células del sistema nervioso producen mielina en el sistema nervioso central?",
      options: ["Células de Schwann", "Oligodendrocitos", "Astrocitos"],
      correctAnswer: "Oligodendrocitos",
      explanation: "Los oligodendrocitos son células gliales que producen mielina en el sistema nervioso central, acelera la conducción de impulsos nerviosos.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/0900feab-1e75-4757-896c-4b0b6f163d99.jpg"
    },
    {
      question: "¿Cuál es la función principal del hipotálamo?",
      options: ["Procesar emociones", "Regular hormonas y temperatura", "Controlar movimientos"],
      correctAnswer: "Regular hormonas y temperatura",
      explanation: "El hipotálamo regula las hormonas, la temperatura corporal, el hambre, la sed y los ciclos de sueño-vigilia.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/0cab6b68-8b08-46a2-aded-c73fe83965ee.jpg"
    },
    {
      question: "¿Qué tipo de células forman la barrera hematoencefálica?",
      options: ["Neuronas", "Células endoteliales", "Microglía"],
      correctAnswer: "Células endoteliales",
      explanation: "La barrera hematoencefálica está formada por células endoteliales especializadas que protegen el cerebro de sustancias tóxicas en la sangre.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/495740f5-cf6a-45c5-8d3e-1c01d10bf560.jpg"
    },
    {
      question: "¿Cuántas ondas cerebrales diferentes se pueden medir en un EEG?",
      options: ["3 tipos", "5 tipos", "7 tipos"],
      correctAnswer: "5 tipos",
      explanation: "El EEG puede medir 5 tipos principales de ondas cerebrales: alfa, beta, gamma, delta y theta, cada una asociada con diferentes estados mentales.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/5cc9e3da-6dde-48b1-a19a-b4f87828bc77.jpg"
    },
    {
      question: "¿Qué porcentaje del consumo total de energía del cuerpo utiliza el cerebro?",
      options: ["10%", "20%", "30%"],
      correctAnswer: "20%",
      explanation: "Aunque el cerebro representa solo el 2% del peso corporal, consume aproximadamente el 20% de toda la energía que produce el cuerpo.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/5bf230e5-0903-417b-89f5-239e696e934f.jpg"
    }
  ],

  muscular: [
    {
      question: "¿Cuántos músculos tiene aproximadamente el cuerpo humano?",
      options: ["400 músculos", "600 músculos", "800 músculos"],
      correctAnswer: "600 músculos",
      explanation: "El cuerpo humano tiene aproximadamente 600 músculos esqueléticos, que representan cerca del 40% del peso corporal.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/a954bc20-898e-4d96-953b-4864bd172328.jpg"
    },
    {
      question: "¿Cuál es el músculo más grande del cuerpo humano?",
      options: ["Bíceps", "Glúteo mayor", "Cuádriceps"],
      correctAnswer: "Glúteo mayor",
      explanation: "El glúteo mayor es el músculo más grande y poderoso del cuerpo humano, esencial para mantener la postura erecta y la locomoción.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/45709380-f7e9-4ff1-abad-bb7d8aebff31.jpg"
    },
    {
      question: "¿Qué tipo de músculo forma el corazón?",
      options: ["Músculo esquelético", "Músculo cardíaco", "Músculo liso"],
      correctAnswer: "Músculo cardíaco",
      explanation: "El corazón está formado por músculo cardíaco, que tiene características únicas como la contracción involuntaria y rítmica.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/3d259dd8-15d1-4865-85be-62805660f0ed.jpg"
    },
    {
      question: "¿Cuál es el músculo más fuerte del cuerpo humano en relación a su tamaño?",
      options: ["Masetero", "Bíceps", "Gastrocnemio"],
      correctAnswer: "Masetero",
      explanation: "El masetero, músculo de la masticación, es considerado el más fuerte en relación a su tamaño, capaz de ejercer una fuerza de mordida de hasta 200 kg.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/0604820e-1591-4ead-9432-57ff393d4938.jpg"
    },
    {
      question: "¿Qué proteína es responsable de la contracción muscular?",
      options: ["Colágeno", "Actina y miosina", "Elastina"],
      correctAnswer: "Actina y miosina",
      explanation: "La contracción muscular ocurre por la interacción de las proteínas actina y miosina, que se desliza una sobre otra durante la contracción.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/b945c731-469d-41a9-8bcc-119596fe5c8d.jpg"
    },
    {
      question: "¿Cuántos músculos se necesitan aproximadamente para sonreír?",
      options: ["10 músculos", "17 músculos", "25 músculos"],
      correctAnswer: "17 músculos",
      explanation: "Se necesitan aproximadamente 17 músculos para sonreír, aunque esto puede variar según la amplitud y tipo de sonrisa.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/7d4e4cde-87ed-48b0-8d30-0b8f450969e6.jpg"
    },
    {
      question: "¿Qué músculo es conocido como el 'músculo del sastre'?",
      options: ["Sartorio", "Recto femoral", "Vasto lateral"],
      correctAnswer: "Sartorio",
      explanation: "El sartorio es el músculo más largo del cuerpo y se llama 'músculo del sastre' porque permite la posición de piernas cruzadas tradicionalmente usada por los sastres.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/f4daa0c3-1459-44a9-a4b4-619edb31a516.jpg"
    },
    {
      question: "¿Cuál es la función principal de los músculos intercostales?",
      options: ["Flexionar el tronco", "Ayudar en la respiración", "Rotar la columna"],
      correctAnswer: "Ayudar en la respiración",
      explanation: "Los músculos intercostales, ubicados entre las costillas, ayudan en la respiración al expandir y contraer la caja torácica.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/d2ee4966-4b54-4115-b88d-cdf8be06d8e6.jpg"
    },
    {
      question: "¿Qué tipo de fibra muscular es más resistente a la fatiga?",
      options: ["Fibras tipo I", "Fibras tipo II", "Fibras mixtas"],
      correctAnswer: "Fibras tipo I",
      explanation: "Las fibras musculares tipo I (rojas) son más resistentes a la fatiga debido a su mayor contenido de mitocondrias y mejor irrigación sanguínea.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/4b7dd957-5089-4a38-9e48-a31c7caff957.jpg"
    },
    {
      question: "¿Cuál es el músculo principal responsable de la inspiración?",
      options: ["Pectorales", "Diafragma", "Intercostales externos"],
      correctAnswer: "Diafragma",
      explanation: "El diafragma es el principal músculo respiratorio. Al contraerse, se aplana y aumenta el volumen torácico, permitiendo la entrada de aire.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/4bc1be41-868a-482a-86c9-6ebd56892859.jpg"
    },
    {
      question: "¿Qué músculo permite la flexión del antebrazo?",
      options: ["Tríceps", "Bíceps", "Deltoides"],
      correctAnswer: "Bíceps",
      explanation: "El bíceps braquial es el músculo principal que permite la flexión del antebrazo sobre el brazo y la supinación del antebrazo.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/55a0c419-2366-49e7-a7f1-c3fa2a65d4aa.jpg"
    },
    {
      question: "¿Cuántos músculos componen el cuádriceps femoral?",
      options: ["2 músculos", "4 músculos", "6 músculos"],
      correctAnswer: "4 músculos",
      explanation: "El cuádriceps femoral está compuesto por 4 músculos: recto femoral, vasto lateral, vasto medial y vasto intermedio.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/a533fd1b-42eb-4a2c-83a0-f4f95fc8930b.jpg"
    },
    {
      question: "¿Qué sucede con el ácido láctico durante el ejercicio intenso?",
      options: ["Se almacena en los músculos", "Se convierte en energía", "Se elimina por la respiración"],
      correctAnswer: "Se almacena en los músculos",
      explanation: "Durante el ejercicio intenso, el ácido láctico se acumula en los músculos cuando el oxígeno es insuficiente, causando fatiga muscular.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/a446feb0-dc00-48d7-85a3-638c009ef205.jpg"
    },
    {
      question: "¿Cuál es la unidad funcional básica del músculo esquelético?",
      options: ["Miofibrilla", "Sarcómero", "Fibra muscular"],
      correctAnswer: "Sarcómero",
      explanation: "El sarcómero es la unidad funcional básica del músculo esquelético, donde ocurre la contracción muscular a nivel molecular.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/0e93e8ec-ad25-4d10-9556-e202ecf2c2ba.jpg"
    },
    {
      question: "¿Qué hormona estimula el crecimiento muscular?",
      options: ["Insulina", "Hormona del crecimiento", "Cortisol"],
      correctAnswer: "Hormona del crecimiento",
      explanation: "La hormona del crecimiento estimula la síntesis de proteínas y el crecimiento muscular, especialmente durante el ejercicio y el sueño.",
      image: "https://pub-cdn.sider.ai/u/U0AWH64ZA5V/web-coder/688d0dc90cd2d7c5a25c383b/resource/29201d41-6e42-4132-9fd9-a1e6bd71240a.jpg"
    }
  ]
};
