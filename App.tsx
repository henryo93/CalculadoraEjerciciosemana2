import { Text, View, TextInput, Button, ScrollView } from 'react-native';
import { useState } from 'react';

//tipops
interface ResultadoEjercicio {
  totalDias: number;
  diasEntrenados: number;
  objetivo: number;
  promedio: number;
  objetivoCumplido: boolean;
  calificacion: 1 | 2 | 3;
  descripcionCalificacion: string;
}
//logica 
const calcularEjercicios = (
  horasDiarias: number[],
  objetivo: number
): ResultadoEjercicio => {

  const totalDias = horasDiarias.length;
  const diasEntrenados = horasDiarias.filter(hora => hora > 0).length;
  const totalHoras = horasDiarias.reduce((suma, hora) => suma + hora, 0);
  const promedio = totalHoras / totalDias;
  const objetivoCumplido = promedio >= objetivo;

  let calificacion: 1 | 2 | 3 = 1;
  let descripcionCalificacion = "NESCESITAS ENTRENAR MAS 😢";

  if (promedio >= objetivo) {
    calificacion = 3;
    descripcionCalificacion = "EXCELENTE TRABAJO🦾🦾🦾";
  } else if (promedio >= objetivo * 0.75) {
    calificacion = 2;
    descripcionCalificacion = "VAS MUY BIEN,SIGUE ASI👌";
  }

  return {
    totalDias,
    diasEntrenados,
    objetivo,
    promedio,
    objetivoCumplido,
    calificacion,
    descripcionCalificacion
  };
};

//componentes
export default function App() {

  const [objetivo, setObjetivo] = useState('2');
  const [horas, setHoras] = useState('3,0,2,4.5,0,1,2'); 
  const [resultado, setResultado] = useState<ResultadoEjercicio | null>(null);

  const calcular = () => {
    const arregloHoras = horas.split(',').map(h => parseFloat(h.trim()));
    const obj = parseFloat(objetivo);

    if (arregloHoras.length !== 7 || arregloHoras.some(isNaN) || isNaN(obj)) {
      alert('Ingresa 7 numeros separados por comas y un objetivo valido');
      return;
    }

    const res = calcularEjercicios(arregloHoras, obj);
    setResultado(res);
  };

  return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      <Text style={{ fontSize: 20, marginBottom: 10 }}>Calculadora de Ejercicio</Text>

      <Text>Horas de ejercicio de cada dia (separadas por comas):</Text>
      <TextInput
        style={{ borderWidth: 1, padding: 5, marginVertical: 10 }}
        value={horas}
        onChangeText={setHoras}
        placeholder="3,0,2,4.5,0,1,2"
      />

      <Text>Objetivo diario (horas):</Text>
      <TextInput
        style={{ borderWidth: 1, padding: 5, marginVertical: 10 }}
        value={objetivo}
        onChangeText={setObjetivo}
        placeholder="2"
        keyboardType="numeric"
      />

      <Button title="Calcular" onPress={calcular} />

      {resultado && (
        <View style={{ marginTop: 20 }}>
          <Text>Promedio diario: {resultado.promedio}</Text>
          <Text>Días entrenados: {resultado.diasEntrenados}</Text>
          <Text>Objetivo cumplido: {resultado.objetivoCumplido ? 'Sí' : 'No'}</Text>
          <Text>Calificacion: {resultado.calificacion}</Text>
          <Text>{resultado.descripcionCalificacion}</Text>
        </View>
      )}
    </ScrollView>
  );
}
