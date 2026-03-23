// SMS.js
export default function SMS() {
  const sendSMS = () => {
    alert("SMS enviado (simulación)");
  };

  return (
    <div>
      <button onClick={sendSMS}>Enviar SMS</button>
    </div>
  );
}