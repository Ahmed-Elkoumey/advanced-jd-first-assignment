// 11th problem
// create secret holder using closures

function createSecretHolder(secret) {
  let hiddenSecret = secret;

  return {
    getSecret() {
      return hiddenSecret;
    },
    setSecret(newSecret) {
      hiddenSecret = newSecret;
    },
  };
}

const secret = createSecretHolder("123");
console.log(secret.getSecret()); // Output: 123
secret.setSecret("456");
console.log(secret.getSecret()); // Output: 456
