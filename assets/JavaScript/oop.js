class Musician {
    constructor(id, name, birth, debut_date, hometown) {
        this.id = id;
        this.name = name;
        this.birth = birth;
        this.debut_date = debut_date;
        this.hometown = hometown;
    }
}
class Type {
    constructor(id, name) {
        this.id = id;
        this.name = name;
    }
}
class Music {
    constructor(id, name, release_date, Musician, Type) {
        this.id = id;
        this.name = name;
        this.release_date = release_date;
        this.author = Musician.name;
        this.type_name = Type.name;
    }
}
