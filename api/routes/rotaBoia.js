import {onMessage, STATUS_BOIA} from "../services/mqttClient.js";

let statusBoia = "";
onMessage("status/boia", (mensagem) => {
  statusBoia = mensagem;
});

class RotaBoia {
  static lerStatus(req, res) {
    try {
      res.status(200).json({
        statusBoia
      })
    } catch (error) {
        res.status(500).json({ error: 'Erro ao ler status da boia' });
    }
  }
    // Implement your logic here
  }

 export default RotaBoia;

