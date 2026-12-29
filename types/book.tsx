export interface BookType {
  bookInfo: {
    title: string;
    color: string;
  };
  isSelected: boolean;
  onClick: Function;
}
