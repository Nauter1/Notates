import { Sequelize } from 'sequelize';

// modelite pathid
import PostModel from "./models/Post.ts";
import UserModel from "./models/User.ts";
import UserPostsModel from "./models/UserPosts.ts";
import ReactionModel from "./models/Reaction.ts";   // path fixed
import BadgesModel from "./models/Badges.ts";       // path fixed
import UserBadgesModel from "./models/UserBadges.ts"
import NewsModel from "./models/News.ts"
import UserNewsModel from "./models/UserNews.ts";

//sequelizei andmebaasi ühendusandmed
const sequelize = new Sequelize(
    process.env.DB_NAME!,
    process.env.DB_USERNAME!,
    process.env.DB_PASSWORD!,
    {
        host: process.env.DB_HOSTNAME!,
        port: Number(process.env.DB_PORT || 3306),
        dialect: "mysql",
        dialectOptions: {
            ssl: {
                minVersion: 'TLSv1.2',
                rejectUnauthorized: true,
            },
        },
        logging: process.env.DB_LOGGING === "false" ? false: console.log,
    }
);

//ühendusmeetod
const connect = async (): Promise<void> => {
    try {
        await sequelize.authenticate();
        console.log("Connection established.");
    } catch (error) {
        console.log("db connection error", error);
    }
};

// mudelite initsialiseerimine
const _Post = PostModel(sequelize);
const _User = UserModel(sequelize);
const _UserPosts = UserPostsModel(sequelize);
const _Badges = BadgesModel(sequelize);
const _Reaction = ReactionModel(sequelize);         // THIS WAS MISSING
const _UserBadges = UserBadgesModel(sequelize);
const _News = NewsModel(sequelize);
const _UserNews = UserNewsModel(sequelize);

//andmebaasi instants ja seostused
_User.hasMany(_UserPosts, { foreignKey: "UserId" });
_UserPosts.belongsTo(_User, { foreignKey: "UserId" });

_User.hasMany(_UserBadges, { foreignKey: "UserId" });
_UserBadges.belongsTo(_User, { foreignKey: "UserId" });

_Badges.hasMany(_UserBadges, { foreignKey: "BadgeId" });
_UserBadges.belongsTo(_Badges, { foreignKey: "BadgeId" });

const db = {
    Sequelize,
    sequelize,
    posts: _Post,
    users: _User,
    userPosts: _UserPosts,
    badges: _Badges,
    reactions: _Reaction,                           // added
    userBadges: _UserBadges,
    news: _News,
    userNews: _UserNews,
};

//sünkroonmeetod
const sync = async (): Promise<void> => {
    await sequelize.sync({ alter: true });
    console.log("DB is synced");
};

//export
export { db, sync, connect };
