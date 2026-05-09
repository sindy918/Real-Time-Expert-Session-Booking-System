const { experts } = require('../mockData');

class ExpertMock {
    static find(query = {}) {
        let filtered = [...experts];
        if (query.category) filtered = filtered.filter(e => e.category === query.category);
        if (query.name && query.name.$regex) {
            const regex = new RegExp(query.name.$regex, query.name.$options);
            filtered = filtered.filter(e => regex.test(e.name));
        }

        const chain = {
            limit: (l) => {
                chain._limit = l;
                return chain;
            },
            skip: (s) => {
                chain._skip = s;
                return chain;
            },
            sort: () => {
                return filtered.slice(chain._skip || 0, (chain._skip || 0) + (chain._limit || filtered.length));
            },
            then: (resolve) => resolve(filtered.slice(chain._skip || 0, (chain._skip || 0) + (chain._limit || filtered.length)))
        };
        return chain;
    }

    static countDocuments(query = {}) {
        let filtered = [...experts];
        if (query.category) filtered = filtered.filter(e => e.category === query.category);
        if (query.name && query.name.$regex) {
            const regex = new RegExp(query.name.$regex, query.name.$options);
            filtered = filtered.filter(e => regex.test(e.name));
        }
        return Promise.resolve(filtered.length);
    }

    static findById(id) {
        return Promise.resolve(experts.find(e => e._id === id));
    }
}

module.exports = ExpertMock;
