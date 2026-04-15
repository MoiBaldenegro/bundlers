const sayHello = () => {
  const $ = document.querySelector.bind(document);
  const app = $('#app');
  app.innerHTML += '<p>Say Hello, webpack!</p>';
};

export default sayHello;