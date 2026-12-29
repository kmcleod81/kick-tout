const { Store } = require("express-session");
const { Op } = require("sequelize");

// Stores login sessions in the database for express-session
class SessionStore extends Store {
  constructor(Session) {
    super();
    this.Session = Session;
  }

  get(sid, done) {
    this.Session.findOne({ where: { sid, expires: { [Op.gt]: new Date() } } })
      .then((row) => (row ? JSON.parse(row.data) : null))
      .then((session) => done(null, session), done);
  }

  set(sid, session, done) {
    this.Session.upsert({
      sid,
      data: JSON.stringify(session),
      expires: session.cookie.expires,
    }).then(() => done(null), done);
  }

  destroy(sid, done) {
    this.Session.destroy({ where: { sid } }).then(() => done(null), done);
  }

  clearExpired() {
    return this.Session.destroy({
      where: { expires: { [Op.lte]: new Date() } },
    });
  }
}

module.exports = SessionStore;
