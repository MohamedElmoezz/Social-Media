export interface IPost {
    id:string;
    body:string;
    postImg:string;
    isLiked : boolean;
    createdOn : Date;
    userId :string;
}