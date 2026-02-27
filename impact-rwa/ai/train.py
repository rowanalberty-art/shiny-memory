import math
import torch
import torch.nn as nn
from torch.utils.data import Dataset, DataLoader
import os

MODEL_PATH = os.path.join(os.path.dirname(__file__), 'model.pt')

class SineDataset(Dataset):
    def __init__(self, seq_len=24, samples=1000):
        self.seq_len = seq_len
        self.samples = samples
        self.data = []
        for i in range(samples):
            phase = (i / samples) * 2 * math.pi
            series = [math.sin(phase + j * 0.2) + 0.1 * torch.randn(1).item() for j in range(seq_len + 1)]
            self.data.append(series)

    def __len__(self):
        return self.samples

    def __getitem__(self, idx):
        s = self.data[idx]
        return torch.tensor(s[:-1], dtype=torch.float32), torch.tensor(s[-1], dtype=torch.float32)

class SimpleModel(nn.Module):
    def __init__(self, seq_len=24):
        super().__init__()
        self.net = nn.Sequential(nn.Linear(seq_len, 64), nn.ReLU(), nn.Linear(64, 1))

    def forward(self, x):
        return self.net(x).squeeze(-1)

def train():
    ds = SineDataset()
    dl = DataLoader(ds, batch_size=32, shuffle=True)
    model = SimpleModel()
    opt = torch.optim.Adam(model.parameters(), lr=1e-3)
    loss_fn = nn.MSELoss()
    for epoch in range(6):
        tot = 0.0
        for xb, yb in dl:
            pred = model(xb)
            loss = loss_fn(pred, yb)
            opt.zero_grad()
            loss.backward()
            opt.step()
            tot += loss.item()
        print(f"Epoch {epoch+1} loss={tot/len(dl):.4f}")
    torch.save(model.state_dict(), MODEL_PATH)
    print('Model saved to', MODEL_PATH)

if __name__ == '__main__':
    train()
