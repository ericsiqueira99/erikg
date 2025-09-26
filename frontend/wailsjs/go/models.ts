export namespace main {
	
	export class ContentItem {
	    id: string;
	    title: string;
	    content: string;
	    links: string[];
	
	    static createFrom(source: any = {}) {
	        return new ContentItem(source);
	    }
	
	    constructor(source: any = {}) {
	        if ('string' === typeof source) source = JSON.parse(source);
	        this.id = source["id"];
	        this.title = source["title"];
	        this.content = source["content"];
	        this.links = source["links"];
	    }
	}

}

