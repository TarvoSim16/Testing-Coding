"""Tic Tac Toe - 2 player terminal game."""


def print_board(board):
    for i in range(3):
        row = " | ".join(board[i])
        print(f" {row}")
        if i < 2:
            print("-----------")


def check_winner(board, player):
    # Rows, columns, diagonals
    for i in range(3):
        if all(board[i][j] == player for j in range(3)):
            return True
        if all(board[j][i] == player for j in range(3)):
            return True
    if all(board[i][i] == player for i in range(3)):
        return True
    if all(board[i][2 - i] == player for i in range(3)):
        return True
    return False


def is_full(board):
    return all(board[i][j] != " " for i in range(3) for j in range(3))


def get_move(player):
    while True:
        try:
            move = int(input(f"Player {player}, enter position (1-9): "))
            if 1 <= move <= 9:
                return move
            print("Enter a number between 1 and 9.")
        except ValueError:
            print("Invalid input. Enter a number.")


def play():
    board = [[" " for _ in range(3)] for _ in range(3)]
    current = "X"

    print("\nTic Tac Toe")
    print("Positions:")
    print(" 1 | 2 | 3")
    print("-----------")
    print(" 4 | 5 | 6")
    print("-----------")
    print(" 7 | 8 | 9\n")

    while True:
        print_board(board)
        print()

        move = get_move(current)
        row, col = divmod(move - 1, 3)

        if board[row][col] != " ":
            print("That spot is taken. Try again.")
            continue

        board[row][col] = current

        if check_winner(board, current):
            print_board(board)
            print(f"\nPlayer {current} wins!")
            break

        if is_full(board):
            print_board(board)
            print("\nIt's a draw!")
            break

        current = "O" if current == "X" else "X"

    if input("\nPlay again? (y/n): ").lower() == "y":
        play()


if __name__ == "__main__":
    play()
