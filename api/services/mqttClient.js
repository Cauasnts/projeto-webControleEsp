
import mqtt from "mqtt";

//Configurações do broker
const MQTT_BROKER_HOST = '9d19cc700cc44018b16cc529b323fc9d.s1.eu.hivemq.cloud';
const MQTT_BROKER_PORT = 8883;
const MQTT_USERNAME = 'ricardodias';
const MQTT_PASSWORD = 'TesteSenai1';

//topicos mqtt
const TOPICO_STATUS = 'aulaLed/04/status';
const TOPICO_COMANDO_LED = 'aulaLed/04/estadoLed';
const STATUS_BOIA = "projeto/04/statusBoia"
const UMIDADE = "projeto/04/umidade";
const TEMPERATURA = "projeto/04/temperatura";
const SENSOR_SOLO = "projeto/04/sensorSolo";
const CONDICAO_SOLO = "projeto/04/condicaoSolo";

let mqttClient;
let subscriptions = {};

//conexao
const mqttOptions = {
    port: MQTT_BROKER_PORT,
    username: MQTT_USERNAME,
    password: MQTT_PASSWORD,
    protocol: 'mqtts',
    reconnectPeriod: 1000,
};

function conectarMqtt() {
    console.log('Tentando conectar ao broker MQTT...');
    mqttClient = mqtt.connect(`mqtts://${MQTT_BROKER_HOST}`, mqttOptions);

    mqttClient.on('connect', () => {
        console.log('Conectado com sucesso!');
        mqttClient.subscribe(TOPICO_STATUS, (err) => {
            if (!err) {
                console.log(`Inscrito no tópico ${TOPICO_STATUS}`);
            }
        })
        mqttClient.subscribe(TOPICO_COMANDO_LED, (err) => {
            if (!err) {
                console.log(`Inscrito no tópico ${TOPICO_COMANDO_LED}`);
            }
        })
        mqttClient.subscribe(STATUS_BOIA, (err) => {
            if (!err) {
                console.log(`Inscrito no tópico ${STATUS_BOIA}`);
            }
        })
        mqttClient.subscribe(UMIDADE, (err) => {
            if (!err) {
                console.log(`Inscrito no tópico ${UMIDADE}`);
            }
        })
        mqttClient.subscribe(TEMPERATURA, (err) => {
            if (!err) {
                console.log(`Inscrito no tópico ${TEMPERATURA}`);
            }
        })
        mqttClient.subscribe(SENSOR_SOLO, (err) => {
            if (!err) {
                console.log(`Inscrito no tópico ${SENSOR_SOLO}`);
            }
        })
        mqttClient.subscribe(CONDICAO_SOLO, (err) => {
            if (!err) {
                console.log(`Inscrito no tópico ${CONDICAO_SOLO}`);
            }
        })
    })
    mqttClient.on('menssage', (topic, message) => {
        if (subscriptions[topic]) {
            subscriptions[topic](message.toString());
        }
    });

    mqttClient.on('error', (error) => {
        console.error('Erro ao se conectar ao broker MQTT:', error);
    });

    mqttClient.on('close', () => {
        console.log('Conexão ao broker MQTT fechada.');
    });

}
function onMessage(topic, callback) {
    subscriptions[topic] = callback;
}
 function publicar(topic, message) {
    if (mqttClient && mqttClient.connected){
                    mqttClient.publish(topic, message, { retain : true });
                    console.log(`Mensagem publicada no tópico ${topic}: ${message}`);
    }else {
        console.error('MQTT client não está conectado. Não foi possível publicar a mensagem.');
    }
 }
conectarMqtt();

export {publicar, onMessage, TOPICO_STATUS, TOPICO_COMANDO_LED , STATUS_BOIA, UMIDADE, TEMPERATURA, SENSOR_SOLO, CONDICAO_SOLO};

