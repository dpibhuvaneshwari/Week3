enum Environment {
  // enum determined
  Local = `LOCAL`,
  Dev = `DEVELOPMENT`,
  Stage = `STAGING`,
  Prod = `PRODUCTION`,
}
function testRun(env: Environment): void {
  //void does not return any thing
  console.log(`Running test in ${env} environment`); 
  //string literals used to print enum type based on call
}
 testRun(Environment.Local);
 testRun(Environment.Dev);
 testRun(Environment.Stage);
 testRun(Environment.Prod);