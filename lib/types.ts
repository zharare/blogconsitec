export type Member = {
  id: number;
  name: string;
  nickname: string | null;
  birthday: string;
  created_at: string;
};

export type PhotoFeedItem = {
  id: number;
  image_url: string;
  description: string | null;
  created_at: string;
  uploaded_by: number | null;
  uploader_name: string | null;
  comments: {
    id: number;
    author_name: string;
    comment_text: string;
    created_at: string;
  }[];
  reactions: {
    love: number;
    celebration: number;
    funny: number;
  };
};
