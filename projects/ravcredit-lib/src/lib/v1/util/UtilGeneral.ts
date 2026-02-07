export class UtilGeneral {

  public static cleanUsername(password: string): string {
    if (password.includes("+") || password.length > 10) {
      let len = 10 // standard Mexico phone length
      let pLen = password.length - 1
      let _password: string[] = []

      for (let i = len; i > 0; i--) {
        _password.push(password[pLen])
        pLen--
      }

      return _password.reverse().join("")
    }

    return password
  }

}
